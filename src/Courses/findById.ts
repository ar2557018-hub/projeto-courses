
import { prisma } from '../prisma.js';

async function main() {
  const courseId = '28495c84-2153-46f1-8e65-5d41ca56b745';

  const course = await prisma.course.findUnique({
    where: {
      id: courseId,
    },
  });

  console.log('--- Curso Encontrado por ID ---');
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