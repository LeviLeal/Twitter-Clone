import { prisma } from '../lib/prisma'

async function main() {
    console.log('Cleaning database...')
    // Deleta em ordem para evitar erros de chave estrangeira (Foreign Key)
    await prisma.follows.deleteMany()
    await prisma.like.deleteMany()
    await prisma.tweet.deleteMany()
    await prisma.user.deleteMany()

    console.log('Seeding database...')

    // 1. Criar Usuários
    const alice = await prisma.user.create({
        data: {
            name: 'Alice Silva',
            username: 'alice_silva',
            email: 'alice@email.com',
            image: 'https://dicebear.com',
        },
    })

    const bob = await prisma.user.create({
        data: {
            name: 'Bob Souza',
            username: 'bob_souza',
            email: 'bob@email.com',
            image: 'https://dicebear.com',
        },
    })

    const carlos = await prisma.user.create({
        data: {
            name: 'Carlos Oliveira',
            username: 'carlos_oliver',
            email: 'carlos@email.com',
            image: 'https://dicebear.com',
        },
    })

    // 2. Criar Tweets Principais
    const tweet1 = await prisma.tweet.create({
        data: {
            body: 'Olá mundo! Meu primeiro tweet aqui nesta rede social.',
            userId: alice.id,
        },
    })

    const tweet2 = await prisma.tweet.create({
        data: {
            body: 'Alguém sabendo se o Prisma atualizou recentemente? O seed está muito rápido!',
            userId: bob.id,
        },
    })

    // 3. Criar Respostas (Replies / Threads)
    await prisma.tweet.create({
        data: {
            body: 'Seja bem-vinda, Alice!',
            userId: bob.id,
            parentId: tweet1.id, // Resposta ao tweet da Alice
        },
    })

    await prisma.tweet.create({
        data: {
            body: 'Sim, a versão 7 está voando! 🚀',
            userId: carlos.id,
            parentId: tweet2.id, // Resposta ao tweet do Bob
        },
    })

    // 4. Criar Curtidas (Likes)
    await prisma.like.create({
        data: {
            userId: bob.id,
            tweetId: tweet1.id,
        },
    })

    await prisma.like.create({
        data: {
            userId: carlos.id,
            tweetId: tweet1.id,
        },
    })

    // 5. Criar Seguidores (Follows)
    // Bob segue Alice
    await prisma.follows.create({
        data: {
            followerId: bob.id,
            followingId: alice.id,
        },
    })

    // Carlos segue Alice e Bob
    await prisma.follows.create({
        data: {
            followerId: carlos.id,
            followingId: alice.id,
        },
    })

    await prisma.follows.create({
        data: {
            followerId: carlos.id,
            followingId: bob.id,
        },
    })

    console.log('Database successfully seeded! 🌱')
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
