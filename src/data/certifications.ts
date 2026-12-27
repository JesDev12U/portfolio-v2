export interface Certification {
  title: string;
  issuer: string;
  date: string;
  /** Nombre del archivo en src/assets/certs (el certificado se ve en un modal, sin salir del sitio) */
  file: string;
  /** Validación pública externa, si existe (se ofrece dentro del modal) */
  href?: string;
  verify: string;
  /** Ícono de marca (simple-icons) y su color, para reconocer de qué trata */
  icon: string;
  color: string;
}

export const certifications: Certification[] = [
  {
    title: 'Certified Mobile Pentester v2 (CMPen-Android), con mérito',
    icon: 'simple-icons:android',
    color: '#3DDC84',
    issuer: 'The SecOps Group',
    date: 'Nov 2026',
    file: 'cmpen-android',
    verify: 'ID 12130595',
  },
  {
    title: 'NDG Linux Essentials',
    icon: 'simple-icons:linux',
    color: '#FCC624',
    issuer: 'Cisco Networking Academy',
    date: 'Mar 2024',
    file: 'linux-essentials',
    verify: 'Ver certificado',
  },
  {
    title: 'Python Essentials 2',
    icon: 'simple-icons:python',
    color: '#FFD43B',
    issuer: 'Cisco Networking Academy y OpenEDG Python Institute',
    date: 'Feb 2023',
    file: 'python-essentials-2',
    href: 'https://www.credly.com/badges/474daeaa-9b7e-4ed1-addb-e13fea31fec7/public_url',
    verify: 'Ver certificado',
  },
  {
    title: 'Curso profesional de C++',
    icon: 'simple-icons:cplusplus',
    color: '#659AD2',
    issuer: 'Azul School',
    date: 'Feb 2023',
    file: 'cpp-azul-school',
    verify: 'ID AS-1675327776-18934-22174',
  },
  {
    title: 'Python Essentials 1',
    icon: 'simple-icons:python',
    color: '#FFD43B',
    issuer: 'Cisco Networking Academy y OpenEDG Python Institute',
    date: 'Oct 2022',
    file: 'python-essentials-1',
    href: 'https://www.credly.com/badges/022b8773-9821-4795-9d7e-902e73e9739b',
    verify: 'Ver certificado',
  },
];
