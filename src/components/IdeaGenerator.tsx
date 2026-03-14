import { useState } from "react";
import { Lightbulb, Sparkles, RefreshCw, Plus, X } from "lucide-react";

const DEFAULT_CATEGORIES = [
  "Tecnología",
  "Educación",
  "Arte",
  "Negocios",
  "Ciencia",
  "Salud",
  "Medio Ambiente",
  "Entretenimiento",
  "Deportes",
  "Gastronomía",
  "Música",
  "Viajes",
  "Moda",
  "Arquitectura",
  "Psicología",
  "Filosofía",
];

const IDEAS_BANK: Record<string, string[]> = {
  Tecnología: [
    "Crear una app que use IA para recomendar recetas según lo que hay en tu nevera",
    "Diseñar un robot educativo que enseñe programación a niños",
    "Desarrollar un sistema de realidad aumentada para museos",
    "Construir una plataforma de intercambio de habilidades tecnológicas",
    "Inventar un dispositivo wearable que mida la calidad del aire",
    "Crear un asistente virtual para personas mayores",
    "Diseñar una app de gamificación para aprender idiomas con IA",
    "Desarrollar un sistema de reciclaje inteligente con sensores IoT",
  ],
  Educación: [
    "Diseñar un juego de mesa que enseñe historia de forma interactiva",
    "Crear un podcast educativo sobre curiosidades científicas",
    "Desarrollar talleres de pensamiento crítico para adolescentes",
    "Organizar un club de lectura virtual con autores invitados",
    "Crear un canal de YouTube sobre experimentos caseros seguros",
    "Diseñar una metodología de aprendizaje basada en proyectos reales",
    "Implementar un sistema de mentoría entre estudiantes de diferentes niveles",
    "Crear una biblioteca digital de recursos educativos abiertos",
  ],
  Arte: [
    "Organizar una exposición de arte digital en espacios públicos",
    "Crear un mural colaborativo con la comunidad local",
    "Diseñar una colección de ilustraciones sobre leyendas urbanas",
    "Producir un cortometraje animado sobre el cambio climático",
    "Crear una instalación artística interactiva con sensores de movimiento",
    "Organizar un festival de arte callejero temático",
    "Diseñar una serie de posters tipográficos con frases inspiradoras",
    "Crear un proyecto de fotografía documental sobre oficios tradicionales",
  ],
  Negocios: [
    "Lanzar un servicio de suscripción de productos locales artesanales",
    "Crear una plataforma de crowdfunding para proyectos comunitarios",
    "Diseñar un marketplace de servicios freelance especializados",
    "Desarrollar un programa de incubación para emprendedores sociales",
    "Crear una consultora de sostenibilidad para pequeñas empresas",
    "Lanzar un servicio de catering saludable para oficinas",
    "Diseñar un modelo de negocio de economía circular",
    "Crear una app de networking profesional por geolocalización",
  ],
  Ciencia: [
    "Crear un laboratorio ciudadano de monitoreo ambiental",
    "Diseñar un kit de experimentos científicos para el hogar",
    "Desarrollar un proyecto de ciencia ciudadana sobre biodiversidad",
    "Organizar un hackathon de soluciones para problemas locales",
    "Crear una serie de infografías sobre descubrimientos recientes",
    "Diseñar un jardín botánico educativo con códigos QR informativos",
    "Desarrollar un simulador interactivo del sistema solar",
    "Crear un programa de divulgación científica en redes sociales",
  ],
  Salud: [
    "Crear una app de meditación guiada con sonidos de la naturaleza",
    "Diseñar un programa de bienestar emocional para estudiantes",
    "Desarrollar recetas saludables adaptadas a diferentes culturas",
    "Organizar caminatas urbanas con guía de mindfulness",
    "Crear un diario digital de gratitud con recordatorios inteligentes",
    "Diseñar un programa de ergonomía para trabajadores remotos",
    "Desarrollar una plataforma de telemedicina comunitaria",
    "Crear talleres de primeros auxilios emocionales",
  ],
  "Medio Ambiente": [
    "Crear un mapa interactivo de puntos de reciclaje en tu ciudad",
    "Diseñar un huerto urbano comunitario en azoteas",
    "Desarrollar un reto viral de reducción de plásticos",
    "Organizar limpiezas de playas o ríos con gamificación",
    "Crear una app que calcule tu huella de carbono diaria",
    "Diseñar un sistema de compostaje para apartamentos pequeños",
    "Desarrollar un proyecto de reforestación con drones",
    "Crear un documental sobre iniciativas ecológicas locales",
  ],
  Entretenimiento: [
    "Crear un juego de escape room basado en misterios históricos",
    "Diseñar un festival de cortometrajes hechos con celular",
    "Desarrollar una app de karaoke con realidad aumentada",
    "Organizar una noche de trivia temática en vivo por streaming",
    "Crear un podcast de storytelling con historias de la comunidad",
    "Diseñar un juego de cartas educativo y divertido",
    "Desarrollar una experiencia de teatro inmersivo",
    "Crear un concurso de talentos virtual con votación en tiempo real",
  ],
  Deportes: [
    "Crear una app de entrenamiento personalizado con IA",
    "Diseñar un torneo comunitario multideporte inclusivo",
    "Desarrollar un sistema de análisis de rendimiento deportivo accesible",
    "Organizar carreras urbanas temáticas con obstáculos creativos",
    "Crear una plataforma de conexión entre deportistas amateur",
    "Diseñar equipamiento deportivo con materiales reciclados",
    "Desarrollar un programa de deporte adaptado para personas con discapacidad",
    "Crear una liga de e-sports educativa para escuelas",
  ],
  Gastronomía: [
    "Crear un recetario digital interactivo de cocina regional",
    "Diseñar un food truck con menú basado en ingredientes de temporada",
    "Desarrollar una app de maridaje inteligente de alimentos y bebidas",
    "Organizar un festival gastronómico multicultural en tu barrio",
    "Crear un canal de cocina que rescate recetas ancestrales",
    "Diseñar un kit de especias del mundo con guía de uso",
    "Desarrollar un servicio de meal prep personalizado por nutrición",
    "Crear talleres de cocina zero waste",
  ],
  Música: [
    "Crear una plataforma de colaboración musical remota",
    "Diseñar un instrumento musical con materiales reciclados",
    "Desarrollar una app que genere playlists según tu estado de ánimo",
    "Organizar jam sessions abiertas en espacios públicos",
    "Crear un programa de musicoterapia para hospitales",
    "Diseñar un curso de producción musical para principiantes",
    "Desarrollar un archivo sonoro de músicas tradicionales en peligro",
    "Crear un festival de música emergente con votación popular",
  ],
  Viajes: [
    "Crear una guía interactiva de turismo sostenible",
    "Diseñar rutas de viaje basadas en experiencias culturales auténticas",
    "Desarrollar una app de intercambio de hospitalidad entre viajeros",
    "Organizar viajes educativos temáticos para grupos pequeños",
    "Crear un blog de viajes con enfoque en accesibilidad",
    "Diseñar un mapa colaborativo de joyas ocultas de cada ciudad",
    "Desarrollar un servicio de guías locales voluntarios",
    "Crear un proyecto fotográfico de paisajes en peligro de desaparecer",
  ],
  Moda: [
    "Crear una plataforma de moda sostenible y segunda mano",
    "Diseñar una colección cápsula con textiles reciclados",
    "Desarrollar una app de estilismo personal con IA",
    "Organizar desfiles de moda inclusiva con modelos diversos",
    "Crear talleres de upcycling de ropa vieja",
    "Diseñar accesorios con impresión 3D personalizada",
    "Desarrollar un sistema de tallas universal más inclusivo",
    "Crear una marca de moda que done parte de sus ganancias",
  ],
  Arquitectura: [
    "Diseñar micro-viviendas modulares asequibles",
    "Crear un proyecto de revitalización de espacios urbanos abandonados",
    "Desarrollar materiales de construcción ecológicos innovadores",
    "Organizar concursos de diseño arquitectónico para jóvenes",
    "Crear maquetas interactivas de ciudades del futuro",
    "Diseñar espacios de coworking inspirados en la naturaleza",
    "Desarrollar un sistema de jardines verticales autosuficientes",
    "Crear un tour virtual de arquitectura emblemática mundial",
  ],
  Psicología: [
    "Crear una app de diario emocional con análisis de patrones",
    "Diseñar un programa de inteligencia emocional para empresas",
    "Desarrollar juegos de mesa que fomenten la comunicación familiar",
    "Organizar círculos de conversación sobre salud mental",
    "Crear una serie de videos sobre sesgos cognitivos cotidianos",
    "Diseñar un kit de herramientas de resiliencia personal",
    "Desarrollar un chatbot de apoyo emocional de primeros auxilios",
    "Crear talleres de gestión del estrés para estudiantes universitarios",
  ],
  Filosofía: [
    "Crear un podcast de debates filosóficos aplicados a la vida diaria",
    "Diseñar un juego de cartas con dilemas éticos modernos",
    "Desarrollar un club de filosofía para niños y adolescentes",
    "Organizar cafés filosóficos mensuales en tu comunidad",
    "Crear una serie de ilustraciones sobre pensadores diversos",
    "Diseñar un curso de pensamiento crítico basado en filosofía clásica",
    "Desarrollar una app de reflexión diaria con citas filosóficas",
    "Crear un proyecto de filosofía visual con arte urbano",
  ],
};

const CATEGORY_EMOJIS: Record<string, string> = {
  Tecnología: "💻",
  Educación: "📚",
  Arte: "🎨",
  Negocios: "💼",
  Ciencia: "🔬",
  Salud: "🏥",
  "Medio Ambiente": "🌿",
  Entretenimiento: "🎭",
  Deportes: "⚽",
  Gastronomía: "🍳",
  Música: "🎵",
  Viajes: "✈️",
  Moda: "👗",
  Arquitectura: "🏛️",
  Psicología: "🧠",
  Filosofía: "💭",
};

const GENERIC_IDEAS = [
  "Crear un proyecto colaborativo que conecte personas con intereses similares",
  "Diseñar una experiencia inmersiva que eduque y entretenga al mismo tiempo",
  "Desarrollar una plataforma digital que resuelva un problema cotidiano",
  "Organizar un evento comunitario que fomente la creatividad colectiva",
  "Crear contenido multimedia que inspire y motive a la acción",
  "Diseñar un producto o servicio que promueva la sostenibilidad",
  "Desarrollar una herramienta que facilite el aprendizaje autodidacta",
  "Crear un movimiento social basado en pequeñas acciones diarias",
];

const IdeaGenerator = () => {
  const [tema, setTema] = useState("");
  const [categoria, setCategoria] = useState("");
  const [ideas, setIdeas] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [customCategories, setCustomCategories] = useState<string[]>([]);
  const [newCategory, setNewCategory] = useState("");
  const [showAddCategory, setShowAddCategory] = useState(false);

  const allCategories = [...DEFAULT_CATEGORIES, ...customCategories];

  const generateIdeas = () => {
    if (!tema.trim() || !categoria) return;

    setIsGenerating(true);
    setIdeas([]);

    setTimeout(() => {
      const categoryIdeas = IDEAS_BANK[categoria] || GENERIC_IDEAS;
      const shuffled = [...categoryIdeas].sort(() => Math.random() - 0.5);
      const selected = shuffled.slice(0, 3).map((idea) => {
        return `${idea} — enfocado en "${tema}"`;
      });
      setIdeas(selected);
      setIsGenerating(false);
    }, 800);
  };

  const reset = () => {
    setTema("");
    setCategoria("");
    setIdeas([]);
  };

  const addCustomCategory = () => {
    const trimmed = newCategory.trim();
    if (!trimmed) return;
    if (allCategories.some((c) => c.toLowerCase() === trimmed.toLowerCase())) return;
    setCustomCategories((prev) => [...prev, trimmed]);
    setNewCategory("");
    setShowAddCategory(false);
  };

  const removeCustomCategory = (cat: string) => {
    setCustomCategories((prev) => prev.filter((c) => c !== cat));
    if (categoria === cat) setCategoria("");
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="gradient-hero py-12 px-4 text-center">
        <div className="max-w-2xl mx-auto animate-fade-in">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-foreground/20 mb-4 animate-float">
            <Lightbulb className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-3">
            Generador de Ideas
          </h1>
          <p className="text-primary-foreground/80 text-lg">
            Ingresa un tema y una categoría para obtener ideas creativas
          </p>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 px-4 py-10">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Tema */}
          <div className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <label className="block text-sm font-semibold text-foreground mb-2">
              🎯 Tema
            </label>
            <input
              type="text"
              value={tema}
              onChange={(e) => setTema(e.target.value)}
              placeholder="Ej: Inteligencia Artificial, Cambio Climático..."
              className="w-full px-4 py-3 rounded-lg border border-border bg-card text-card-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all"
            />
          </div>

          {/* Categoría */}
          <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <label className="block text-sm font-semibold text-foreground mb-3">
              📂 Categoría
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {allCategories.map((cat) => {
                const isCustom = customCategories.includes(cat);
                return (
                  <button
                    key={cat}
                    onClick={() => setCategoria(cat)}
                    className={`relative px-3 py-2.5 rounded-lg text-sm font-medium transition-all border group ${
                      categoria === cat
                        ? "bg-primary text-primary-foreground border-primary shadow-md scale-105"
                        : "bg-card text-card-foreground border-border hover:border-primary/50 hover:shadow-sm"
                    }`}
                  >
                    {CATEGORY_EMOJIS[cat] || "✨"} {cat}
                    {isCustom && (
                      <span
                        onClick={(e) => {
                          e.stopPropagation();
                          removeCustomCategory(cat);
                        }}
                        className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </span>
                    )}
                  </button>
                );
              })}

              {/* Add category button */}
              {!showAddCategory ? (
                <button
                  onClick={() => setShowAddCategory(true)}
                  className="px-3 py-2.5 rounded-lg text-sm font-medium border border-dashed border-primary/40 text-primary hover:bg-primary/5 transition-all flex items-center justify-center gap-1"
                >
                  <Plus className="w-4 h-4" /> Añadir
                </button>
              ) : (
                <div className="col-span-2 sm:col-span-4 flex gap-2">
                  <input
                    type="text"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && addCustomCategory()}
                    placeholder="Nombre de la categoría..."
                    autoFocus
                    className="flex-1 px-3 py-2.5 rounded-lg border border-border bg-card text-card-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                  <button
                    onClick={addCustomCategory}
                    disabled={!newCategory.trim()}
                    className="px-4 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium disabled:opacity-50 transition-all"
                  >
                    Añadir
                  </button>
                  <button
                    onClick={() => {
                      setShowAddCategory(false);
                      setNewCategory("");
                    }}
                    className="px-3 py-2.5 rounded-lg border border-border bg-card text-card-foreground text-sm transition-all hover:bg-muted"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Botones */}
          <div className="flex gap-3 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <button
              onClick={generateIdeas}
              disabled={!tema.trim() || !categoria || isGenerating}
              className="flex-1 gradient-primary text-primary-foreground font-semibold py-3 px-6 rounded-lg flex items-center justify-center gap-2 hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
            >
              {isGenerating ? (
                <RefreshCw className="w-5 h-5 animate-spin" />
              ) : (
                <Sparkles className="w-5 h-5" />
              )}
              {isGenerating ? "Generando..." : "Generar Ideas"}
            </button>
            {ideas.length > 0 && (
              <button
                onClick={reset}
                className="px-4 py-3 rounded-lg border border-border bg-card text-card-foreground hover:bg-muted transition-all"
              >
                <RefreshCw className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Ideas generadas */}
          {ideas.length > 0 && (
            <div className="space-y-3 pt-2">
              <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-accent" />
                Ideas generadas
              </h2>
              {ideas.map((idea, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl gradient-card border border-border shadow-sm animate-scale-in"
                  style={{ animationDelay: `${i * 0.15}s` }}
                >
                  <div className="flex gap-3 items-start">
                    <span className="text-2xl mt-0.5">
                      {CATEGORY_EMOJIS[categoria] || "✨"}
                    </span>
                    <p className="text-card-foreground leading-relaxed">{idea}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 px-4 text-center border-t border-border bg-muted/50">
        <p className="text-sm text-muted-foreground">
          © 2026 | Creado por Profesor Bill Papas
        </p>
        <p className="text-sm text-muted-foreground">
          © 2026 | Todos los Derechos Reservados
        </p>
      </footer>
    </div>
  );
};

export default IdeaGenerator;
