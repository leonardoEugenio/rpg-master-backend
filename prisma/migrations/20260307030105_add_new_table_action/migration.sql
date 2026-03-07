-- CreateTable
CREATE TABLE "Action" (
    "id" SERIAL NOT NULL,
    "summary" TEXT NOT NULL,
    "sumary_response" TEXT NOT NULL,
    "is_success" BOOLEAN NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id_character" INTEGER NOT NULL,

    CONSTRAINT "Action_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Action" ADD CONSTRAINT "Action_id_character_fkey" FOREIGN KEY ("id_character") REFERENCES "Character"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
