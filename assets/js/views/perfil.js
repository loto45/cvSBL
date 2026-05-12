export const obtenerPerfil = () => {
  return `
    <div class="perfil-contenedor">
        <!-- Cabecera con Foto y Título -->
        <div class="perfil-cabecera">
            <div class="perfil-imagen-wrapper">
                <img src="https://www.liderempresarial.com/wp-content/uploads/2024/07/Juegos-Mundiales.jpeg" >
            </div>
            <h1 class="perfil-nombre">Samuel Bautista Lira</h1>
            <h2 class="perfil-titulo">Software Engineer Jr</h2>
            <p class="perfil-descripcion">
                Estudiante con enfoque en arquitectura de sistemas y gestión de requerimientos. Mi especialidad es transformar las necesidades de un negocio en documentación técnica precisa y soluciones automatizadas.
            </p>
            <div class="perfil-enlaces">
                <a href="https://www.linkedin.com/in/samuel-b-90a173364" target="_blank" rel="noopener noreferrer" class="btn-terminal">./Linkedin.sh</a>
                <a href="#" class="btn-terminal">./GitHub.sh</a>
            </div>
        </div>

        <!-- Secciones de Información Estilo Terminal -->
        <div class="perfil-secciones-verticales">
            <div class="terminal-box">
                <div class="terminal-header">[Competencias_Clave]</div>
                <ul class="lista-terminal">
                    <li class="skill-item"><span>Resiliencia & Disciplina</span><span class="valor-exito">9/10</span></li>
                    <li class="skill-item"><span>Adaptabilidad Global</span><span class="valor-exito">9/10</span></li>
                    <li class="skill-item"><span>Ética & Colaboración</span><span class="valor-acento">8/10</span></li>
                    <li class="skill-item"><span>Gestión & Proactividad</span><span class="valor-acento">8/10</span></li>
                </ul>
            </div>

            <div class="terminal-box">
                <div class="terminal-header">[Formación_Complementaria]</div>
                <ul class="lista-terminal">
                    <li class="skill-item-vertical">
                        <span class="label">Desarrollo & Datos:</span>
                        <span class="valor">Desarrollo de API con Node.js, Visualización de Datos con Python y automatización de procesos backend.</span>
                    </li>
                    <li class="skill-item-vertical">
                        <span class="label">Calidad & QA:</span>
                        <span class="valor">Medición de Calidad en Procesos de Automatización y aseguramiento de estándares técnicos.</span>
                    </li>
                    <li class="skill-item-vertical">
                        <span class="label">Gestión & Estrategia:</span>
                        <span class="valor">Gestión de Organizaciones Efectivas, Excelencia en Gestión de Proyectos e Intro a UX Design.</span>
                    </li>
                </ul>
            </div>

            <div class="terminal-box">
                <div class="terminal-header">[Información_Adicional_&_Movilidad]</div>
                <ul class="lista-terminal">
                    <li class="skill-item-vertical">
                        <span class="label">Documentación:</span>
                        <span class="valor">Pasaporte activo con disponibilidad para viajar nacional e internacionalmente.</span>
                    </li>
                    <li class="skill-item-vertical">
                        <span class="label">Idiomas:</span>
                        <span class="valor">Inglés (Certificación B1+ en preparación técnica para IT).</span>
                    </li>
                    <li class="skill-item-vertical">
                        <span class="label">Perfil Global:</span>
                        <span class="valor">Experiencia intercultural y adaptabilidad demostrada en estancia internacional.</span>
                    </li>
                </ul>
            </div>
        </div>
    </div>
  `;
};
