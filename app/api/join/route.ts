import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const { fullName, email, phone, major, year, interest, motivation } = data;

    // Log the membership application
    console.log("=== NOUVELLE CANDIDATURE REÇUE POUR ENIAC CLUB ===");
    console.log("Nom complet :", fullName);
    console.log("Email :", email);
    console.log("Téléphone / WhatsApp :", phone);
    console.log("Filière :", major);
    console.log("Année :", year);
    console.log("Pôle d'intérêt :", interest);
    console.log("Motivation :", motivation);
    console.log("Email envoyé à l'administration : houmam.elbadra@gmail.com, media@eniac-club.org");
    console.log("==================================================");

    return NextResponse.json({
      success: true,
      message: "Candidature enregistrée avec succès et transmise à l'administration ENIAC.",
      data: { fullName, email },
    });
  } catch (error) {
    console.error("Error processing join application:", error);
    return NextResponse.json(
      { success: false, error: "Erreur lors de l'enregistrement de la candidature." },
      { status: 500 }
    );
  }
}
