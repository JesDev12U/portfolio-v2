// Punto de entrada: cada módulo se encarga de una parte de la página.
import { iniciaNavegacion } from './navegacion';
import { iniciaProgreso } from './progreso';
import { iniciaConectores } from './conectores';
import { iniciaTrabajo } from './trabajo';
import { iniciaSitios } from './sitios';
import { iniciaVisores } from './visor';

iniciaNavegacion();
iniciaProgreso();
iniciaConectores();
iniciaTrabajo();
iniciaSitios();
iniciaVisores();
