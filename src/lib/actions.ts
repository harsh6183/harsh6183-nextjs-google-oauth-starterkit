import { schema } from "@/lib/schema";
import db from "@/lib/db/db";
import { executeAction } from "@/lib/executeAction";
import bcrypt from "bcryptjs";

const signUp = async (formData: FormData) => {
  return executeAction({
    actionFn: async () => {
      const email = formData.get("email") as string;
      const password = formData.get("password") as string;

      const validatedData = schema.parse({ email, password });

    
      const existingUser = await db.user.findUnique({
        where: { email: validatedData.email.toLowerCase() },
      });

      if (existingUser) {
        throw new Error("Email is already registered");
      }

   
      const hashedPassword = await bcrypt.hash(validatedData.password, 10);

      
      await db.user.create({
        data: {
          email: validatedData.email.toLowerCase(),
          password: hashedPassword,
        },
      });
    },
    successMessage: "Signed up successfully",
  });
};

export { signUp };
