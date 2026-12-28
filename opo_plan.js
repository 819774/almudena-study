// Esquemas y plan diario de la oposición de Unizar (examen 23/01/2027).
window.OPO_ESQ = [
{g:"Normativa general", blk:["ce"], t:"La Constitución de un vistazo", k:"tree", d:{root:["Constitución de 1978","169 artículos · título preliminar + 10 títulos"],kids:[
 ["Derechos","Título I",["Art. 14 igualdad","Arts. 15-29 fundamentales (amparo)","Art. 18.4 límite a la informática","Art. 30.2 objeción (amparo)"]],
 ["Poderes","Títulos II a VI",["II Corona","III Cortes Generales","IV Gobierno y Administración (art. 103)","V Gobierno-Cortes","VI Poder Judicial"]],
 ["Resto","Títulos VII a X",["VII Economía y Hacienda","VIII Organización territorial (art. 137)","IX Tribunal Constitucional","X Reforma"]]]},
 x:"Cae mucho «qué título es…» y los artículos sueltos que tocan a la Administración y a la informática.", tr:"Los títulos pares de poderes: IV Gobierno, VI Judicial. Y el 18.4 es el «artículo informático»."},
{g:"Normativa general", blk:["proc"], t:"Plazos de la Ley 39/2015", k:"cols", d:[
 ["Resolver","3 meses si la norma no dice nada · máx. 6 salvo ley · simplificada: 30 días"],
 ["Subsanar","10 días hábiles con aviso de desistimiento"],
 ["Notificación electrónica","Rechazada a los 10 días naturales sin abrirla"],
 ["Recursos","Alzada: 1 mes, se resuelve en 3 · Reposición: 1 mes, se resuelve en 1 · Revisión: 4 años o 3 meses"]],
 x:"Los plazos por días son hábiles: fuera sábados, domingos y festivos. Los de meses o años, de fecha a fecha.", tr:"«Alzada 1-3, reposición 1-1»."},
{g:"Normativa general", blk:["proc","l40"], t:"Ley 39 frente a Ley 40", k:"cols", d:[
 ["Ley 39/2015 · hacia fuera","Procedimiento con la ciudadanía: interesados, plazos, notificaciones, recursos, revisión de oficio. Art. 14: quién está obligado a relacionarse electrónicamente."],
 ["Ley 40/2015 · hacia dentro","Cómo se organiza la Administración: principios (art. 3), órganos colegiados (quórum: presidencia, secretaría y la mitad), abstención, responsabilidad, sede y actuación automatizada (art. 41), convenios (4 + 4 años)."]],
 x:"Si la pregunta habla de un ciudadano que pide algo, es la 39. Si habla de órganos, convenios o funcionamiento interno, es la 40.", tr:"39 = procedimiento, 40 = organización."},
{g:"Normativa general", blk:["empleo"], t:"TREBEP en cuatro cajas", k:"tree", d:{root:["RDL 5/2015 · TREBEP",""],kids:[
 ["Personal","art. 8",["Funcionario de carrera","Interino","Laboral","Eventual"]],
 ["Grupos","art. 76",["A1 y A2 (grado)","B (técnico superior)","C1 y C2"]],
 ["Situaciones","art. 85",["Servicio activo","Servicios especiales","Servicio en otras AAPP","Excedencia","Suspensión"]],
 ["Faltas","art. 97",["Muy graves: 3 años","Graves: 2 años","Leves: 6 meses (sanción leve: 1 año)"]]]},
 x:"La inamovilidad es solo de los funcionarios de carrera. La OEP se ejecuta en 3 años improrrogables.", tr:"22 días hábiles de vacaciones y 6 de asuntos propios."},
{g:"Normativa TIC", blk:["ens","eni","rgpd"], t:"Los tres esquemas de la Administración digital", k:"cols", d:[
 ["ENS · RD 311/2022","Seguridad. Dimensiones CITAD (confidencialidad, integridad, trazabilidad, autenticidad, disponibilidad). Categorías básica, media y alta. Auditoría cada 2 años en media y alta."],
 ["ENI · RD 4/2010","Interoperabilidad organizativa, semántica, técnica y en el tiempo. Se desarrolla con las Normas Técnicas de Interoperabilidad (NTI)."],
 ["RGPD + LOPDGDD","Reglamento 2016/679 y LO 3/2018. Brecha: 72 h. Derechos: 1 mes + 2. Menores: 14 años. DPD obligatorio en organismos públicos."]],
 x:"Tres normas que salen juntas en casi todos los exámenes de informática pública.", tr:"ENS = seguro, ENI = se entienden, RGPD = datos personales."},
{g:"Normativa TIC", blk:["ens"], t:"Cómo se categoriza un sistema en el ENS", k:"steps", d:[
 ["Valorar la información","Por cada dimensión: bajo, medio o alto."],
 ["Valorar los servicios","Igual, dimensión por dimensión."],
 ["Tomar el máximo","La categoría la marca la dimensión con nivel más alto."],
 ["Aplicar medidas","Anexo II: marco organizativo, operacional y medidas de protección."],
 ["Auditar","Media y alta: auditoría formal cada 2 años. Básica: autoevaluación."]],
 x:"Principios básicos del art. 5: seguridad como proceso integral, gestión basada en riesgos, prevención-detección-respuesta, líneas de defensa, vigilancia continua, reevaluación periódica y diferenciación de responsabilidades.", tr:"Una sola dimensión en ALTO hace el sistema ALTO."},
{g:"Normativa TIC", blk:["lcsp"], t:"Contratos públicos (Ley 9/2017)", k:"cols", d:[
 ["Contrato menor","Obras < 40.000 € · servicios y suministros < 15.000 €"],
 ["Garantía definitiva","5 % del precio final ofertado, sin IVA"],
 ["Duración servicios","Máximo 5 años con prórrogas, como regla general"],
 ["Racionalización","Acuerdos marco, sistemas dinámicos de adquisición y centrales de contratación"]],
 x:"Toda la información del contrato va al perfil de contratante (art. 63).", tr:"«40 obras, 15 el resto»."},
{g:"Administración electrónica", blk:["eadm","crypto"], t:"Firmar y cifrar", k:"steps", d:[
 ["Hash del documento","SHA-256 resume el contenido."],
 ["Firmar","El emisor cifra el hash con SU clave privada."],
 ["Verificar","Quien recibe lo comprueba con la clave pública del emisor (certificado X.509)."],
 ["¿Revocado?","CRL (lista) u OCSP (consulta en línea)."],
 ["Guardar","Formatos AdES: CAdES, XAdES, PAdES, JAdES; nivel T con sello de tiempo, LTA para largo plazo."]],
 x:"La firma da autenticidad, integridad y no repudio, pero NO confidencialidad. Para que solo lo lea el destinatario se cifra con SU clave pública.", tr:"Firmo con mi privada, cifro con tu pública."},
{g:"Administración electrónica", blk:["eadm"], t:"Servicios comunes de la AGE", k:"cols", d:[
 ["Identificarse","Cl@ve (PIN, Permanente, certificado) y eIDAS"],
 ["Firmar y validar","@firma y VALIDe"],
 ["Registros y notificaciones","SIR (registros), DEHú y Notific@"],
 ["Datos y red","Plataforma de Intermediación (SCSP), Carpeta Ciudadana, red SARA, DIR3, FACe (facturas)"]],
 x:"En el examen del Ayuntamiento cayeron VALIDe y el catálogo SCSP: hay servicios intermediados y no intermediados.", tr:"VALIDe = validar; FACe = facturas; DIR3 = directorio de unidades."},
{g:"Gestión TIC", blk:["gest"], t:"ITIL 4 en una página", k:"tree", d:{root:["ITIL 4","Sistema de valor del servicio"],kids:[
 ["Cadena de valor","",["Planificar","Mejorar","Involucrar","Diseñar y transicionar","Obtener o construir","Entregar y dar soporte"]],
 ["Prácticas clave","",["Incidencias: restaurar ya","Problemas: causa raíz","Cambios","Configuración: CMDB con CI y relaciones"]],
 ["Acuerdos","",["SLA con el cliente","OLA entre equipos internos","UC con proveedores"]]]},
 x:"Continuidad: RPO = cuántos datos puedo perder; RTO = cuánto tardo en volver. Normas: 27001 seguridad, 20000 servicios, 22301 continuidad, 38500 gobierno TI.", tr:"Incidencia apaga el fuego; problema busca quién lo encendió."},
{g:"Sistemas", blk:["cpd","virt","ha"], t:"Del CPD a la nube", k:"pyramid", d:[
 ["SaaS","Consumes el software ya gestionado"],
 ["PaaS","Despliegas tu código; el proveedor da la plataforma"],
 ["IaaS","Tú administras sistema operativo y aplicaciones"],
 ["Virtualización","Hipervisor tipo 1 (ESXi, KVM, Hyper-V) · contenedores comparten núcleo"],
 ["CPD","Tier I a IV · RAID · SAN (bloques, zoning + LUN masking) y NAS (ficheros)"]],
 x:"vSphere HA reinicia las VM si cae un host; DRS reparte carga con vMotion. Keepalived usa VRRP; HAProxy balancea en capa 4 o 7.", tr:"Cuanto más arriba en la pirámide, menos gestionas tú."},
{g:"Sistemas", blk:["cpd"], t:"RAID y copias", k:"cols", d:[
 ["RAID 1","Espejo · 2 discos"],["RAID 5","Paridad · mín. 3 · aguanta 1 fallo"],["RAID 6","Doble paridad · mín. 4 · aguanta 2"],["RAID 10","Espejo + bandas · mín. 4"]],
 x:"Copias: completa; incremental (desde la última de cualquier tipo); diferencial (desde la última completa). Regla 3-2-1.", tr:"RAID no es copia de seguridad."},
{g:"Redes", blk:["redes"], t:"OSI con sus protocolos y equipos", k:"pyramid", d:[
 ["7 Aplicación","HTTP, DNS, SMTP, IMAP, LDAP, SNMP"],
 ["6 Presentación · 5 Sesión","TLS, codificación"],
 ["4 Transporte","TCP fiable · UDP rápido · puertos"],
 ["3 Red","IP, ICMP, OSPF, BGP · router"],
 ["2 Enlace","MAC 48 bits, VLAN 802.1Q, STP, ARP · switch"],
 ["1 Física","Cable, fibra, Wi-Fi · hub, repetidor"]],
 x:"Cae casi seguro: en qué capa trabaja cada equipo, TCP frente a UDP, para qué sirve ARP y rangos privados RFC 1918 (10/8, 172.16/12, 192.168/16).", tr:"«Fíjate En Robert, Te Saluda Para Algo», de abajo arriba."},
{g:"Redes", blk:["redes","serv"], t:"Puertos que tienes que saber", k:"cols", d:[
 ["Web y acceso","HTTP 80 · HTTPS 443 · SSH 22 · RDP 3389"],
 ["Correo","SMTP 25 (587 envío) · IMAP 143/993 · POP3 110/995"],
 ["Infraestructura","DNS 53 · DHCP 67/68 · SNMP 161/162 · NTP 123"],
 ["Directorio y BBDD","LDAP 389 · LDAPS 636 · Oracle 1521 · MySQL 3306 · PostgreSQL 5432"]],
 x:"IMAP deja el correo en el servidor; POP3 lo descarga. DHCP sigue DORA: Discover, Offer, Request, Ack.", tr:"Cada protocolo seguro cambia de puerto: HTTP 80 → HTTPS 443, LDAP 389 → LDAPS 636, IMAP 143 → 993."},
{g:"Seguridad", blk:["seg","idm"], t:"Capas de defensa", k:"funnel", d:[
 ["Perímetro","Cortafuegos de red, DMZ, IPS"],
 ["Aplicación web","WAF en capa 7 contra inyección SQL, XSS (OWASP Top 10: 1.º control de acceso roto)"],
 ["Identidad","SSO con SAML 2.0, OAuth 2.0 + OpenID Connect, Kerberos en AD, MFA"],
 ["Puesto","EDR: comportamiento, telemetría y respuesta"]],
 x:"Respuesta a incidentes: CCN-CERT para el sector público, INCIBE-CERT para ciudadanía y empresas. Directiva NIS2 (2022/2555).", tr:"OAuth autoriza, OpenID Connect autentica."},
{g:"Desarrollo y datos", blk:["dev"], t:"Scrum y ágil", k:"tree", d:{root:["Scrum (Guía 2020)",""],kids:[
 ["Roles","",["Product Owner (cancela el sprint)","Scrum Master","Developers"]],
 ["Eventos","",["Sprint ≤ 1 mes","Planning","Daily 15 min","Review","Retrospective"]],
 ["Artefactos","",["Product Backlog","Sprint Backlog","Incremento"]]]},
 x:"Manifiesto Ágil: individuos sobre procesos, software que funciona sobre documentación, colaboración con el cliente sobre negociación contractual, respuesta al cambio sobre seguir un plan.", tr:"Solo el Product Owner puede cancelar un sprint."},
{g:"Desarrollo y datos", blk:["dev"], t:"Diseño y calidad del software", k:"cols", d:[
 ["Principios","Bajo acoplamiento, alta cohesión · encapsulamiento = datos + métodos juntos"],
 ["Patrones GoF","Creacionales (Singleton, Factory, Builder) · estructurales (Adapter, Facade, Proxy) · comportamiento (Observer, Strategy)"],
 ["Pruebas","Caja blanca (ramas) · caja negra (partición de equivalencia, valores límite) · regresión"],
 ["DevOps","Git (stash, bisect, pull = fetch + merge) · integración continua = compilar + probar todo"]],
 x:"Trazabilidad hacia atrás: del componente al requisito que lo generó. Hacia delante: del requisito al código y las pruebas.", tr:"Atrás = ¿de dónde viene esto?"},
{g:"Desarrollo y datos", blk:["datos"], t:"Bases de datos", k:"cols", d:[
 ["SQL","DDL (CREATE, ALTER, DROP, TRUNCATE) · DML (SELECT, INSERT, UPDATE, DELETE) · DCL (GRANT, REVOKE) · TCL (COMMIT, ROLLBACK)"],
 ["Normalización","1FN atómicos · 2FN sin dependencias parciales · 3FN sin transitivas · FNBC todo determinante es clave"],
 ["Oracle","SGA: Shared Pool (SQL analizado y diccionario), Buffer Cache, Redo Log Buffer · PGA privada"],
 ["Análisis","Kimball: estrella, hechos y dimensiones (SCD tipo 2 versiona) · Big Data 3 V: volumen, velocidad, variedad"]],
 x:"Modelo E/R: el grado es el número de entidades de la relación; la cardinalidad, cuántas ocurrencias se asocian.", tr:"TRUNCATE es DDL: no admite WHERE ni ROLLBACK."},
{g:"IA", blk:["ia"], t:"Inteligencia artificial para el examen", k:"cols", d:[
 ["Aprendizaje","Supervisado (etiquetas) · no supervisado (clustering) · por refuerzo (recompensa)"],
 ["Modelos","Transformer (atención, 2017) → LLM · agentes: planifican y usan herramientas"],
 ["Normas","Reglamento (UE) 2024/1689: inaceptable, alto, limitado (transparencia), mínimo"],
 ["España","AESIA: entidad pública con personalidad propia, sede en A Coruña, autoridad de vigilancia del mercado"]],
 x:"Sobreajuste: memoriza el entrenamiento y generaliza mal.", tr:"Un chatbot tiene que avisar de que es una IA (riesgo limitado)."}
];

// Plan diario hasta el examen. kind: n = normal, sim = mini simulacro, weak = tus bloques más flojos, fin = repaso suave.
window.OPO_PLAN = {
exam: "2027-01-23",
days: [
 ["2026-12-28","n",["redes","ce"],"Redes I y Constitución"],
 ["2026-12-29","n",["redes","proc"],"Redes II y Ley 39"],
 ["2026-12-30","n",["seg","crypto"],"Seguridad y criptografía"],
 ["2026-12-31","n",["ens","eni","rgpd"],"ENS, ENI y protección de datos"],
 ["2027-01-01","n",["dev","igual"],"Desarrollo e igualdad"],
 ["2027-01-02","n",["datos","empleo"],"Bases de datos y TREBEP"],
 ["2027-01-03","sim",[],"Mini simulacro 1"],
 ["2027-01-04","n",["eadm","l40"],"Administración electrónica y Ley 40"],
 ["2027-01-05","n",["gest","lcsp"],"Gestión TIC y contratos"],
 ["2027-01-06","n",["virt","cpd"],"Virtualización, nube y CPD"],
 ["2027-01-07","n",["so","ha","serv"],"Sistemas operativos y servicios"],
 ["2027-01-08","n",["web","idm","libre"],"Web, identidad y software libre"],
 ["2027-01-09","n",["ia","uzesp"],"IA y Universidad"],
 ["2027-01-10","sim",[],"Mini simulacro 2"],
 ["2027-01-11","n",["redes","seg"],"Segunda vuelta: redes y seguridad"],
 ["2027-01-12","n",["dev","datos"],"Segunda vuelta: desarrollo y datos"],
 ["2027-01-13","n",["eadm","crypto","ens"],"Segunda vuelta: e-administración y ENS"],
 ["2027-01-14","n",["proc","l40","empleo","ce"],"Segunda vuelta: parte general"],
 ["2027-01-15","n",["gest","lcsp","rgpd"],"Segunda vuelta: gestión y normativa"],
 ["2027-01-16","n",["virt","cpd","so","ha"],"Segunda vuelta: sistemas"],
 ["2027-01-17","sim",[],"Mini simulacro 3"],
 ["2027-01-18","weak",[],"Tus 3 bloques más flojos"],
 ["2027-01-19","weak",[],"Tus 3 bloques más flojos"],
 ["2027-01-20","sim",[],"Simulacro final (50 preguntas)"],
 ["2027-01-21","weak",[],"Fallos y bloques flojos"],
 ["2027-01-22","fin",[],"Repaso suave y a dormir pronto"]
]};
