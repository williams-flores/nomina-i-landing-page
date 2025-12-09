import { Resend } from "resend"
import { NextResponse } from "next/server"

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: Request) {
  try {
    const { email, feedback } = await request.json()

    // Validación simple
    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 })
    }

    // --- SOLO ENVÍO INTERNO (A TI) ---
    const { data, error } = await resend.emails.send({
      from: "NOMINAI App <onboarding@resend.dev>", // Esto NO lo cambies, es obligatorio en modo gratis
      to: process.env.INTERNAL_NOTIFICATION_EMAIL!, 
      replyTo: email, 
      subject: "🚀 Nuevo Lead en NOMINAI",
      html: `
        <div style="font-family: sans-serif; padding: 20px; border: 1px solid #e5e7eb; border-radius: 8px;">
          <h2>Nuevo usuario interesado</h2>
          <p><strong>Email del usuario:</strong> ${email}</p>
          
          <hr style="margin: 20px 0; border-top: 1px solid #e5e7eb;" />
          
          <h3>Feedback recibido:</h3>
          <p style="background-color: #f3f4f6; padding: 15px; border-radius: 5px;">
            ${feedback ? feedback : "No dejó comentarios extra."}
          </p>
        </div>
      `,
    })

    if (error) {
      console.error("Error enviando correo interno:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    // Todo salió bien
    console.log("Notificación enviada con éxito ID:", data?.id);
    return NextResponse.json({ success: true })

  } catch (error: any) {
    console.error("Error en el servidor:", error)
    return NextResponse.json({ error: "Internal Error" }, { status: 500 })
  }
}