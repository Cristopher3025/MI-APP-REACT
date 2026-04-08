function InicioPage() {
  const author = import.meta.env.VITE_AUTHOR;

  return (
    <div>
      <h1>Sistema de gestión</h1>
      <p>Bienvenido a la aplicación React conectada con la API en Express.</p>
      <p>
        Usa el menú para ingresar al módulo de usuarios, productos, clientes y proveedores.
      </p>

      {/* Nueva sección */}
      <footer style={{ marginTop: "20px", fontStyle: "italic" }}>
        Página desarrollada por: {author}
      </footer>
    </div>
  );
}

export default InicioPage;
