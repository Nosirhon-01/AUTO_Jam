import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Hash the password
  const hashedPassword = await bcrypt.hash('admin123', 10);

  // Create admin user
  const admin = await prisma.admin.upsert({
    where: { email: 'admin@autojam.uz' },
    update: {},
    create: {
      email: 'admin@autojam.uz',
      password: hashedPassword,
    },
  });

  console.log('✅ Admin user created:', admin);
  console.log('📧 Email: admin@autojam.uz');
  console.log('🔑 Password: admin123');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
