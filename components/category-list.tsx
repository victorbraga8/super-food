// pegar as categorias do db
// server component não precisa ter rota de api

import { db } from "@/lib/prisma";
import Image from "next/image";

export default async function CategoryList() {
    const categories = await db.category.findMany({});

    return (
        <>
            Category List Temp
            {categories.map((category) => {
                return (
                    <div className="flex flex-row items-center" key={category.id}>
                        <Image width={30} height={30} alt={category.name} src={category.imageUrl} />
                        {category.name}
                    </div>
                )
            })}
        </>
    )

}


// export default CategoryList;