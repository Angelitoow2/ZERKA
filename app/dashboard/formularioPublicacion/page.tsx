import FormularioPublicacion from "../FormularioPublicacion";

export default function Page() {
    return (
        <main className="p-6 pb-24">
            <h1 className="text-2xl font-bold mb-6">Nueva publicación</h1>
            <FormularioPublicacion />
        </main>
    );
}