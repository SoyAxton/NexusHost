// Cliente y funciones de autenticación de NexusHost
(() => {
  const cfg = window.NEXUSHOST_CONFIG || {};
  const valid = cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY &&
    cfg.SUPABASE_URL.startsWith("https://") &&
    !cfg.SUPABASE_URL.includes("PEGAR_AQUI") &&
    !cfg.SUPABASE_ANON_KEY.includes("PEGAR_AQUI");

  if (!valid) {
    window.nexusAuthReady = false;
    window.nexusAuthError = "Falta configurar config.js con la URL y la clave anon/public de Supabase.";
    return;
  }

  const client = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);
  window.nexusAuthReady = true;
  window.nexusAuth = {
    client,
    async register(name, email, password) {
      return client.auth.signUp({
        email: email.trim().toLowerCase(),
        password,
        options: { data: { full_name: name.trim() } }
      });
    },
    async login(email, password) {
      return client.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password
      });
    },
    async logout() {
      return client.auth.signOut();
    },
    async session() {
      const { data, error } = await client.auth.getSession();
      if (error) throw error;
      return data.session;
    }
  };
})();