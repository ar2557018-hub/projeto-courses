import process from 'node:process';

import { prisma } from '../prisma.js';

async function main() {
  const courseId = '28495c84-2153-46f1-8e65-5d41ca56b745';

  const result = await prisma.course.delete({
    where: {
      id: courseId,
    },
  });

  console.log('--- Curso Deletado com Sucesso ---');
  console.log(result);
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