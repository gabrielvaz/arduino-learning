import fs from "fs"
import path from "path"
import matter from "gray-matter"

const contentDirectory = path.join(process.cwd(), "content")

export function getAllProjectIds() {
    const fileNames = fs.readdirSync(contentDirectory)
    return fileNames
        .filter((fileName) => fileName.startsWith("project-"))
        .map((fileName) => {
            return {
                params: {
                    id: fileName.replace(/\.md$/, "").replace("project-", ""),
                },
            }
        })
}

export async function getContentData(filename: string) {
    const fullPath = path.join(contentDirectory, `${filename}.md`)
    const fileContents = fs.readFileSync(fullPath, "utf8")
    const { content, data } = matter(fileContents)

    return {
        content,
        metadata: data,
    }
}
