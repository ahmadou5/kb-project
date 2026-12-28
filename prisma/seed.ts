import prisma from "../prisma"

async function main() {
  const models = await prisma.modelMetadata.findMany()
  const students = await prisma.students.findMany()
  const perfCount = await prisma.performanceData.count()

  console.log(
    `[Seed Verified] Models: ${models.length}, Students: ${students.length}, Performance Records: ${perfCount}`
  )
}

main().catch((err) => {
  console.error("Seed error:", err)
  process.exit(1)
})

