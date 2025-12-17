import { ChatInterface } from "@/components/ChatInterface";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const sessionID = params.sessionID;

  const id = Array.isArray(sessionID) ? sessionID[0] : sessionID;

  console.log(`[DEBUG] Page load. Raw sessionID param:`, sessionID);
  console.log(`[DEBUG] Extracted ID:`, id);

  if (!id) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100 text-black">
        <div className="bg-white p-8 rounded-lg shadow-md max-w-md text-center">
          <h1 className="text-xl font-bold mb-4">Session ID manquante</h1>
          <p className="mb-4">Veuillez fournir un paramètre sessionID dans l'URL pour charger la discussion.</p>
          <div className="bg-gray-100 p-3 rounded text-sm font-mono text-gray-600 break-all">
            ?sessionID=33783199808
          </div>
          <a
            href="/?sessionID=33783199808"
            className="mt-6 inline-block bg-[#008069] text-white px-4 py-2 rounded hover:bg-[#006d59] transition-colors"
          >
            Tester avec un exemple
          </a>
        </div>
      </div>
    );
  }

  return <ChatInterface sessionID={id} />;
}
