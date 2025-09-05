// prisma/seed.ts
import { PrismaClient } from '@/app/generated/prisma';
import 'dotenv/config';


// garanta que o DIRECT_URL existe quando rodar seed
if (!process.env.DIRECT_URL) {
    console.error('DIRECT_URL não definido. Use .env.remote ou exporte a env.');
    process.exit(1);
}

// força o client a usar a conexão direta
const prisma = new PrismaClient({
    datasources: { db: { url: process.env.DIRECT_URL! } },
});

async function main() {
    await prisma.products.deleteMany();
    await prisma.category.deleteMany();
    await prisma.restaurant.deleteMany();

    const mcDonalds = await prisma.restaurant.create({
        data: {
            name: "McDonald's",
            imageUrl: "https://picsum.photos/seed/mc/400/300",
            deliveryFee: "7.90",
            develiveryTime: 30,
        },
    });

    const subway = await prisma.restaurant.create({
        data: {
            name: "Subway",
            imageUrl: "https://picsum.photos/seed/subway/400/300",
            deliveryFee: "5.50",
            develiveryTime: 25,
        },
    });

    const burgers = await prisma.category.create({
        data: { name: "Burgers", imageUrl: "https://picsum.photos/seed/burgers/400/300" },
    });
    const sandwiches = await prisma.category.create({
        data: { name: "Sandwiches", imageUrl: "https://picsum.photos/seed/sandwiches/400/300" },
    });
    const drinks = await prisma.category.create({
        data: { name: "Drinks", imageUrl: "https://picsum.photos/seed/drinks/400/300" },
    });

    await prisma.products.createMany({
        data: [
            {
                name: "Big Mac",
                description: "Dois hambúrgueres, alface, queijo, molho especial...",
                imageUrl: "https://picsum.photos/seed/bigmac/400/300",
                price: "24.90",
                discountPercentage: 0,
                restaurantId: mcDonalds.id,
                categoryId: burgers.id,
            },
            {
                name: "Cheeseburger",
                description: "Clássico cheeseburger com carne e queijo",
                imageUrl: "https://picsum.photos/seed/cheeseburger/400/300",
                price: "12.90",
                discountPercentage: 10,
                restaurantId: mcDonalds.id,
                categoryId: burgers.id,
            },
            {
                name: "Italian B.M.T.",
                description: "Sanduíche Subway com salame, pepperoni e presunto",
                imageUrl: "https://picsum.photos/seed/bmt/400/300",
                price: "20.00",
                discountPercentage: 0,
                restaurantId: subway.id,
                categoryId: sandwiches.id,
            },
            {
                name: "Refrigerante 500ml",
                description: "Coca-Cola, Guaraná, Fanta",
                imageUrl: "https://picsum.photos/seed/soda/400/300",
                price: "8.00",
                discountPercentage: 0,
                restaurantId: mcDonalds.id,
                categoryId: drinks.id,
            },
        ],
        skipDuplicates: true,
    });
}

main()
    .then(async () => {
        console.log('Seed concluído com sucesso!');
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
