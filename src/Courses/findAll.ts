import { prisma } from '../prisma.js';

async function main() {
  const courses = await prisma.course.findMany();

  console.log('--- Lista de Todos os Cursos ---');
  console.table(courses);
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