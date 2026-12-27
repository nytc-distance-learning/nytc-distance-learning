/* Optional production adapter. Keep keys in deployment configuration, never in Git. */
window.GraysonSupabase = (() => {
  let client = null;
  function configure({url, anonKey} = {}) {
    if (!url || !anonKey || !window.supabase?.createClient) return null;
    client = window.supabase.createClient(url, anonKey);
    return client;
  }
  function getClient() { return client; }
  return {configure, getClient};
})();
