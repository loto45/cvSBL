export const obtenerInicio = () => {
  return `
    <div class="inicio-contenedor">
        <div class="terminal-welcome">
            <h1 class="typing-text">./bienvenido_usuario.sh</h1>
            <p class="subtitle">Explorando el historial de proyectos y colaboraciones:</p>
        </div>

        <div class="proyectos-grid">
            <!-- Proyecto: UAQ -->
            <div class="proyecto-card">
                <div class="card-header">
                    <span class="status-dot"></span>
                    <span class="folder-name">Servicio Social @ UAQ</span>
                </div>
                <div class="card-body">
                    <p class="tags">#Wix #Joomla #Requirements</p>
                    <p class="description">
                        Levantamiento de requerimientos y gestión de contenidos mediante CMS para la optimización de plataformas institucionales.
                    </p>
                    <div class="colaboracion">
                        <span class="label">Entidad:</span>
                        <span class="entidad">Universidad Autónoma de Querétaro</span>
                    </div>
                </div>
            </div>

            <!-- Proyecto: Nuevo Continente -->
            <div class="proyecto-card">
                <div class="card-header">
                    <span class="status-dot"></span>
                    <span class="folder-name">Prácticas @ Nuevo Continente</span>
                </div>
                <div class="card-body">
                    <p class="tags">#SoftwareArchitecture #Docs</p>
                    <p class="description">
                    Se realizó el análisis estructural y la elaboración de documentación técnica para sistemas internos, con un enfoque prioritario en la escalabilidad y el orden del código.                    </p>
                    <div class="colaboracion">
                        <span class="label">Entidad:</span>
                        <span class="entidad">Colegio Nuevo Continente</span>
                    </div>
                </div>
            </div>

            <!-- Proyecto: Panthers Track -->
            <div class="proyecto-card">
                <div class="card-header">
                    <span class="status-dot"></span>
                    <span class="folder-name">Panthers Track & Field</span>
                </div>
                <div class="card-body">
                    <p class="tags">#DataAnalysis #Athletics #App</p>
                    <p class="description">
                    Se desarrolló una página web para la gestión de inscripciones y administración de marcas para un equipo de atletismo.                    </p>
                    <div class="colaboracion">
                        <span class="label">Entidad:</span>
                        <span class="entidad">Panthers Track Team</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
  `;
};
