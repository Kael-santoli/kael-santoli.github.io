window.CYBER_PORTFOLIO = {
  profile: {
    alias: "lymax1337",
    github: "Kael-santoli",
    githubUrl: "https://github.com/Kael-santoli",
    writeupsRepo: "https://github.com/Kael-santoli/writype-HTB",
    youtubeVideo: "https://youtu.be/DE_W2fUHGEY",
    role: "Ciberseguridad · Red Team & Blue Team DFIR",
    bio: "Estudiante y practicante de ciberseguridad enfocado en Linux, análisis forense (DFIR), redes TCP/IP y pentesting ético en Hack The Box. Construyendo herramientas locales en Python/Bash y compartiendo guías prácticas desde cero.",
  },
  arsenal: [
    "Kali Linux (WSL + Win-KeX)", "Nmap", "Wireshark / tshark", "Python 3",
    "Bash Scripting", "Impacket", "Log Forensics (utmp/auth.log)", "Tor Hidden Services",
    "OpenVPN / Redes", "Git & GitHub"
  ],
  labs: [
    {
      id: "archetype",
      name: "Archetype",
      platform: "Hack The Box · Starting Point",
      category: "red",
      os: "Windows",
      image: "assets/img/kali-red.jpg",
      summary: "Enumeración SMB con credenciales de configuración filtradas, ejecución remota sobre MSSQL (xp_cmdshell) y escalada hacia SYSTEM con Impacket.",
      tags: ["SMB", "MSSQL", "Impacket", "WinPEAS", "PowerShell"],
      repoPath: "https://github.com/Kael-santoli/writype-HTB/tree/main/machines/starting-point/archetype",
      details: {
        objective: "Practicar enumeración de recursos compartidos SMB, abuso controlado de xp_cmdshell en Microsoft SQL Server y revisión de credenciales almacenadas en historial de PowerShell.",
        steps: [
          "Escaneo de puertos con Nmap detectando SMB (445) y Microsoft SQL Server (1433).",
          "Inspección de recurso compartido público en SMB encontrando archivo prod.dtsConfig con credenciales de servicio.",
          "Conexión a MSSQL mediante impacket-mssqlclient, habilitación de xp_cmdshell y obtención de shell inicial.",
          "Revisión de ConsoleHost_history.txt y pivote a cuenta administrativa con impacket-psexec."
        ],
        snippet: "# Enumeración de servicios y conexión MSSQL\nnmap -sCV -p 135,139,445,1433 10.129.x.x -oN nmap_archetype.txt\npython3 mssqlclient.py ARCHETYPE/sql_svc@10.129.x.x -windows-auth",
        mitigation: "Deshabilitar acceso anónimo en SMB, no almacenar contraseñas en archivos de configuración planos (.dtsConfig) y restringir xp_cmdshell en SQL Server."
      }
    },
    {
      id: "brutus",
      name: "Brutus",
      platform: "Hack The Box · Sherlock (DFIR)",
      category: "blue",
      os: "Linux Forensics",
      image: "assets/img/cicada-forensics.png",
      summary: "Investigación forense de intrusión SSH: correlación de eventos en auth.log con registros binarios de sesiones activas wtmp usando parser propio en Python.",
      tags: ["DFIR", "auth.log", "wtmp / utmp.py", "SSH Brute Force", "Timeline"],
      repoPath: "https://github.com/Kael-santoli/writype-HTB/tree/main/sherlocks/brutus",
      details: {
        objective: "Reconstruir la línea temporal de un ataque de fuerza bruta por SSH, identificar la IP atacante, la cuenta comprometida y la persistencia creada tras el acceso.",
        steps: [
          "Filtrado y cronología de intentos fallidos y sesiones exitosas en auth.log.",
          "Decodificación de registros binarios wtmp mediante utmp.py para validar inicios de sesión reales y duración de cada conexión.",
          "Correlación de escalada de privilegios vía sudo y alta de usuario no autorizado."
        ],
        snippet: "# Parseo binario de wtmp con utmp.py hacia CSV para timeline\npython3 utmp.py wtmp > wtmp_timeline.csv\ngrep -iE 'Accepted|sudo|useradd' auth.log",
        mitigation: "Deshabilitar autenticación por contraseña en SSH (usar llaves Ed25519), aplicar Fail2ban o rate-limiting y auditar cuentas con privilegios sudo."
      }
    },
    {
      id: "cincodetiburon",
      name: "CincoDeTiburon",
      platform: "Hack The Box · Sherlock (Network DFIR)",
      category: "blue",
      os: "PCAPNG & Malware Analysis",
      image: "assets/img/kali-purple.jpg",
      summary: "Análisis forense de captura pcapng y flujos reconstruidos: decodificación de payload cifrado con XOR en Python y extracción de procesos ejecutados en memoria de red.",
      tags: ["Wireshark", "PCAPNG", "XOR Decoder", "Process Telemetry", "Python"],
      repoPath: "https://github.com/Kael-santoli/writype-HTB/tree/main/sherlocks/cincodetiburon",
      details: {
        objective: "Analizar una captura de red (.pcapng), extraer streams sospechosos, decodificar artefactos binarios ofuscados con XOR y reconstruir los comandos ejecutados.",
        steps: [
          "Inspección de streams TCP/HTTP en la captura .pcapng y extracción de binarios transferidos.",
          "Escritura de xor.py en Python para revertir la ofuscación byte a byte del archivo stash.bin.",
          "Creación de parse_procs.py para decodificar estructuras TLV de procesos, rutas, comandos y PPID desde tshark."
        ],
        snippet: "# Decodificación de stream TLV de procesos desde captura\ntshark -r captura.pcapng -T fields -e frame.number -e data | python3 parse_procs.py",
        mitigation: "Inspeccionar tráfico saliente anómalo (egress filtering), bloquear ejecución de binarios no firmados desde rutas temporales y monitorizar procesos hijos sospechosos."
      }
    }
  ],
  projects: [
    {
      id: "ws-superlab",
      name: "Wireshark SuperLab (TUI + Live Traffic)",
      badge: "BLUE TEAM / NETWORKING",
      image: "assets/img/kali-purple.jpg",
      summary: "Laboratorio interactivo en Python (Rich TUI) que integra Kali WSL con Wireshark en Windows bajo perfil SOC dedicado y simulador de tráfico en vivo.",
      stack: ["Python", "Rich", "Wireshark", "PCAP", "WSL-Windows Bridge"],
      code: "#!/usr/bin/env python3\n# Wireshark SuperLab (Kali WSL + Windows Wireshark)\nWIN_PROFILE = 'SuperLab_SOC'\n# Conecta escenarios live/traffic_sim.py con filtros SOC en Wireshark.exe",
      architecture: "Conecta módulos de práctica en JSON (data/modules.json), generadores de tráfico simulado en vivo y apertura directa de capturas en Wireshark para Windows con un perfil de columnas y colores SOC preconfigurado."
    },
    {
      id: "kali-htb-launcher",
      name: "Kali HTB Dual-Monitor Launcher",
      badge: "INFRAESTRUCTURA / PENTESTING",
      image: "assets/img/kali-red.jpg",
      summary: "Automatización de arranque para laboratorios Hack The Box: verifica túnel OpenVPN (MTU 1120), levanta Win-KeX TigerVNC sin pérdida de nitidez y abre en Monitor 2 a 1080p.",
      stack: ["Batch", "WSL2", "OpenVPN", "TigerVNC / Win-KeX", "Networking"],
      code: "wsl.exe -d kali-linux -- bash -lc \"kali-ready server-win labs\"\nstart \"\" \"win-kex-win-x64.exe\" -PreferredEncoding=Raw -FullScreen=1 localhost:1",
      architecture: "Elimina fricción al iniciar cada laboratorio de HTB asegurando conectividad VPN estable (MTU ajustado a 1120 para evitar fragmentación) y escritorio Kali fluido en segundo monitor."
    },
    {
      id: "writype-framework",
      name: "writype-HTB & Scaffolding CLI",
      badge: "DOCUMENTACIÓN / DEVSECOPS",
      image: "assets/img/cicada-forensics.png",
      summary: "Repositorio estructurado con .gitignore estricto anti-fugas (VPNs, flags, hashes, pcaps), plantillas Red/Blue y script new_lab.sh para estandarizar cada writeup.",
      stack: ["Git", "Bash", "Markdown", "SecOps Hygiene"],
      code: "./new_lab.sh machine nombre-maquina\n./new_lab.sh sherlock nombre-sherlock\n./new_lab.sh project nombre-herramienta",
      architecture: "Diseñado para publicar evidencia técnica reproducible y scripts limpios en GitHub manteniendo bloqueado todo archivo sensible (.ovpn, user.txt, root.txt, capturas pesadas)."
    },
    {
      id: "onion-service-lab",
      name: "Tor Hidden Service Lab (.onion)",
      badge: "PRIVACIDAD / REDES",
      image: "assets/img/brand-rune.png",
      summary: "Despliegue local de servicios ocultos sobre red Tor para comprender enrutamiento cebolla, publicación aislada sin exponer IP pública y hardening básico web.",
      stack: ["Tor", "HiddenService", "HTML", "Linux Networking"],
      code: "# Configuración aislada de HiddenServiceDir & HiddenServicePort\n# Mapeo local 127.0.0.1:8080 -> dominio .onion v3",
      architecture: "Laboratorio controlado en Kali para entender el funcionamiento criptográfico de los descriptores v3 de Tor y la separación entre puerto interno local y punto de encuentro."
    },
    {
      id: "autosub-studio",
      name: "AutoSub Studio (GPU CUDA + NVENC)",
      badge: "AUTOMATIZACIÓN / CONTENIDO",
      image: "assets/img/brand-ly1337.png",
      summary: "Pipeline 100% local en Python con faster-whisper CUDA y FFmpeg NVENC para producir tutoriales técnicos de Kali Linux en YouTube y Shorts con glosario de comandos.",
      stack: ["Python", "faster-whisper CUDA", "FFmpeg NVENC", "Tkinter GUI"],
      code: "python pipeline.py \"clase_kali.mp4\" --mode youtube_1440p_vp9 --style tiktok_yellow --enhance-voice",
      architecture: "Automatiza extracción de voz, transcripción alineada palabra por palabra en GPU, corrección de comandos Linux mediante diccionario JSON editable y renderizado final en 1080p/1440p/9:16."
    }
  ],
  roadmap: [
    {
      phase: "Fase I — Cimientos de Sistemas, Redes y Terminal",
      status: "COMPLETADO / EN PRÁCTICA CONTINUA",
      type: "done",
      items: [
        "Certificación verificada: Cisco Networking Academy — Introduction to Cybersecurity.",
        "Dominio operativo de terminal Linux (usuarios, permisos, redirección, procesos, bash, herramientas de red).",
        "Análisis de paquetes y protocolos TCP/IP, DNS, ICMP y HTTP con Wireshark SuperLab.",
        "Automatización de entorno Kali WSL + OpenVPN HTB + Git/GitHub limpio."
      ]
    },
    {
      phase: "Fase II — Práctica Dual Red Team & Blue Team (Actual)",
      status: "EN PROGRESO ACTIVO",
      type: "active",
      items: [
        "Resolución y documentación pública de Hack The Box Starting Point y Máquinas Easy (Linux & Windows).",
        "Investigación forense en HTB Sherlocks (logs SSH/Linux, análisis PCAPNG, reconstrucción de timelines y scripting en Python).",
        "Publicación semanal de guías prácticas de Kali Linux desde cero en YouTube y Shorts."
      ]
    },
    {
      phase: "Fase III — Especialización y Metas Técnicas",
      status: "OBJETIVO PRÓXIMO",
      type: "goal",
      items: [
        "Consolidar perfil técnico hacia Junior Pentester / SOC Analyst Tier 1 (eJPT / HTB CDSA / CPTS path).",
        "Construir herramientas propias open-source en Python y Bash para triage forense y enumeración automatizada.",
        "Completar repositorio de +20 writeups reproducibles con enfoque en remediación real."
      ]
    }
  ]
};
