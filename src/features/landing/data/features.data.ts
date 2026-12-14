import {
  AppWindow,
  Download,
  Heart,
  History,
  Languages,
  ListMusic,
  ListPlus,
  Palette,
  SlidersHorizontal,
  Sparkles,
  User,
} from "lucide-react";

export const featuresData = {
  title: "Todo lo que trae Vint",
  phoneAlt: "Buscar y explorar por ánimo en Vint",
  highlights: [
    {
      icon: ListPlus,
      title: "Trae tus playlists",
      badge: "Nuevo",
      description:
        "Pega el enlace de Spotify o YouTube Music, revisa la vista previa y mira cómo se importa canción por canción.",
    },
    {
      icon: Download,
      title: "Sin conexión",
      description:
        "Descargas en segundo plano con aviso de progreso. Sin señal, Vint te muestra lo que ya tienes guardado.",
    },
    {
      icon: Sparkles,
      title: "Para ti",
      description: "Recomendaciones y “This is” de tus artistas.",
    },
    {
      icon: Palette,
      title: "Colores de cada portada",
      description: "La pantalla toma el tono de la canción que está sonando.",
    },
  ],
  more: [
    { icon: Heart, title: "Favoritos", description: "Y se descargan solos si lo activas." },
    { icon: ListMusic, title: "Playlists", description: "Con tu propia portada." },
    { icon: History, title: "Cola e historial", description: "Aleatorio y lo último que escuchaste." },
    { icon: AppWindow, title: "Widget", description: "Controla la música desde el inicio." },
    { icon: SlidersHorizontal, title: "Ecualizador", description: "El del sistema, integrado." },
    { icon: User, title: "Tu perfil", description: "Foto, nombre y un saludo según la hora." },
    { icon: Languages, title: "Español e inglés", description: "En el idioma de tu teléfono." },
  ],
};
