import process from 'node:process';

import { prisma } from '../prisma.js';

async function main() {
  const course = await prisma.course.create({
    data: {
      name: 'Node.js com Prisma',
      description: 'Curso completo de APIs em Node.js com Prisma ORM',
      duration: 40,
    },
  });

  console.log('--- Curso criado com sucesso ---');
  console.log(course);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });