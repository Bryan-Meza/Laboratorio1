const estudiante={
    matricula: 'A00001',
    nombre: 'Bryan',
    edad: 20,
    direccion: {
        ciudad: 'Ciudad',
        cp: 2003
    }
};

console.log(estudiante);
console.table(estudiante);

const estudiante2 = {...estudiante};
estudiante2.nombre = 'Ramon';
console.log(estudiante2);