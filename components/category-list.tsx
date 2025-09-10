// pegar as categorias do db
// server component não precisa ter rota de api

import { db } from "@/lib/prisma";


// const CategoryList = async () => {
//     const categories = await db.category.findMany();
//     console.log("Categories:", categories)
//     return (
//         <>
//             Category List
//         </>
//     )
// }

export default async function CategoryList() {
    const categories = await db.category.findMany({});
    console.log("Categories:", categories)
    return (
        <>
            Category List Temp
        </>
    )

}


// export default CategoryList;