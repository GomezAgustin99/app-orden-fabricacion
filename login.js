async function mostrarPantalla() {
  const { data: { session } } = await supabaseClient.auth.getSession();

  document.getElementById('login').hidden = !!session;
  document.getElementById('contenido').hidden = !session;
  if (!session) return;

  const { data, error } = await supabaseClient
    .from('perfiles')
    .select('rol')
    .eq('id', session.user.id)
    .single();

  if (error) return console.error(error);
  console.log('Rol:', data.rol);
}

document.getElementById('entrar').addEventListener('click', async () => {
  const { error } = await supabaseClient.auth.signInWithPassword({
    email: document.getElementById('email').value,
    password: document.getElementById('clave').value
  });
  document.getElementById('error').textContent =
    error ? 'Usuario o contraseña incorrectos' : '';
  if (!error) mostrarPantalla();
});

document.getElementById('salir').addEventListener('click', async () => {
  await supabaseClient.auth.signOut();
  location.reload();
});

mostrarPantalla();