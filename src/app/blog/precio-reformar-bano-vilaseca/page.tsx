import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata: Metadata = {
  title: { absolute: "Cuánto cuesta reformar un baño en Vila-seca y La Pineda" },
  description:
    "Precios orientativos para reformar un baño en Vila-seca y La Pineda: cambio de bañera por ducha, baño completo y baño con nueva distribución. Qué sube y qué baja el presupuesto.",
  alternates: { canonical: "/blog/precio-reformar-bano-vilaseca" },
  openGraph: {
    title: "Cuánto cuesta reformar un baño en Vila-seca y La Pineda",
    description: "Rangos orientativos por tipo de obra, partidas que encarecen el baño en pisos de costa y cómo comparar presupuestos sin sorpresas.",
    url: "/blog/precio-reformar-bano-vilaseca",
    type: "article",
    images: ["/images/blog/precio-reformar-bano-vilaseca.webp"],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Cuánto cuesta reformar un baño en Vila-seca y La Pineda",
  datePublished: "2026-12-13",
  dateModified: "2026-12-13",
  author: { "@type": "Organization", name: "RV Reformas Vila-seca" },
  publisher: { "@id": "https://reformasvilaseca.es/#business" },
  image: "https://reformasvilaseca.es/images/blog/precio-reformar-bano-vilaseca.webp",
};

export default function PostPrecioBanoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <BreadcrumbSchema
        items={[
          { name: "Inicio", url: "/" },
          { name: "Blog", url: "/blog" },
          { name: "Cuánto cuesta reformar un baño", url: "/blog/precio-reformar-bano-vilaseca" },
        ]}
      />

      <article className="bg-beige">
        <header className="relative h-[420px] md:h-[520px] w-full overflow-hidden">
          <Image src="/images/blog/precio-reformar-bano-vilaseca.webp" alt="Baño reformado con ducha de obra, ilustración sobre cuánto cuesta reformar un baño en Vila-seca" title="Precio de reformar un baño en Vila-seca y La Pineda" fill className="object-cover" priority sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black/85" />
          <div className="relative z-10 h-full flex flex-col items-center justify-end text-center px-5 pb-16">
            <span className="bg-accent text-white text-xs font-bold px-4 py-2 rounded-full uppercase tracking-wider mb-5">Guía de precios</span>
            <h1 className="font-display font-extrabold text-[34px] md:text-[52px] lg:text-[60px] text-white leading-[1.05] max-w-[1000px]">Cuánto cuesta reformar un baño en Vila-seca y La Pineda</h1>
            <p className="font-body text-white/70 text-sm uppercase tracking-wider mt-4">13 diciembre 2026 &middot; 8 min de lectura</p>
          </div>
        </header>

        <div className="mx-auto max-w-[800px] px-5 py-16 md:py-24 flex flex-col gap-7">
          <p className="font-body text-subtitle text-lg leading-relaxed">
            Saber cuánto cuesta reformar un baño en Vila-seca y La Pineda es la primera pregunta de casi todas las llamadas que recibimos. La respuesta corta: un cambio de bañera por ducha bien hecho suele moverse entre 2.000 y 3.500 €, un baño completo de tamaño normal entre 4.000 y 7.000 €, y un baño con cambio de distribución o materiales de gama alta puede pasar de 8.000 €. Son cifras orientativas, que dependen del estado de las instalaciones, de los metros y, sobre todo, de lo que elijas en azulejo, sanitarios y grifería. Aquí te explicamos de dónde sale cada tramo y qué mirar en un presupuesto.
          </p>

          <h2 className="font-display font-extrabold text-[28px] md:text-[36px] text-dark mt-4">Precio de reforma de baño por tipo de obra</h2>
          <p className="font-body text-subtitle text-base leading-relaxed">
            No hay dos baños iguales, pero en los pisos del municipio casi todos los encargos caen en uno de estos tres grupos. La tabla resume rangos que manejamos como punto de partida; el importe exacto solo se puede cerrar después de ver el baño.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-dark/10 bg-white">
            <table className="w-full text-left font-body text-sm md:text-base">
              <thead className="bg-dark text-white">
                <tr>
                  <th className="px-4 py-3 font-display font-bold">Tipo de reforma</th>
                  <th className="px-4 py-3 font-display font-bold">Qué incluye</th>
                  <th className="px-4 py-3 font-display font-bold">Rango orientativo</th>
                </tr>
              </thead>
              <tbody className="text-subtitle">
                <tr className="border-t border-dark/10">
                  <td className="px-4 py-3 font-semibold text-dark">Cambio de bañera por ducha</td>
                  <td className="px-4 py-3">Retirar bañera, plato extraplano, mampara, alicatado de la zona y grifería termostática.</td>
                  <td className="px-4 py-3 whitespace-nowrap">2.000 – 3.500 €</td>
                </tr>
                <tr className="border-t border-dark/10">
                  <td className="px-4 py-3 font-semibold text-dark">Baño completo (4–6 m²)</td>
                  <td className="px-4 py-3">Demolición, fontanería y desagües nuevos, electricidad, suelo y paredes, sanitarios, mueble y mampara.</td>
                  <td className="px-4 py-3 whitespace-nowrap">4.000 – 7.000 €</td>
                </tr>
                <tr className="border-t border-dark/10">
                  <td className="px-4 py-3 font-semibold text-dark">Baño con nueva distribución o gama alta</td>
                  <td className="px-4 py-3">Mover inodoro o ducha, ducha de obra con sumidero lineal, gran formato, sanitarios suspendidos.</td>
                  <td className="px-4 py-3 whitespace-nowrap">7.000 – 11.000 €</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="font-body text-subtitle text-sm leading-relaxed italic">
            Precios orientativos con IVA, para pisos de Vila-seca y La Pineda. Dependen del estado previo, del acceso, de los materiales elegidos y de si hay que resolver humedades o instalaciones comunitarias.
          </p>

          <h2 className="font-display font-extrabold text-[28px] md:text-[36px] text-dark mt-4">Por qué el precio por metro cuadrado engaña en un baño</h2>
          <p className="font-body text-subtitle text-base leading-relaxed">
            En nuestra página de <Link href="/servicios/reformas-banos" className="text-accent underline">reformas de baños</Link> damos tarifas por metro cuadrado como referencia, y sirven para comparar calidades. Pero en un baño pequeño el metro sale más caro de lo que parece: el inodoro, el lavabo, la grifería, la mampara y la mano de obra del fontanero cuestan prácticamente lo mismo en un baño de 3 m² que en uno de 6 m². Por eso un aseo diminuto de un apartamento de La Pineda no cuesta la mitad que un baño principal del doble de tamaño, sino bastante más de la mitad.
          </p>
          <p className="font-body text-subtitle text-base leading-relaxed">
            Lo que realmente mueve la cifra son las partidas: cuántos metros de azulejo hay que poner, si la fontanería se cambia entera o se aprovecha, si el desagüe obliga a levantar el suelo y qué gama de acabados eliges. Cuando compares dos presupuestos, compáralos partida por partida, no por el total.
          </p>

          <h2 className="font-display font-extrabold text-[28px] md:text-[36px] text-dark mt-4">Lo que encarece un baño en pisos de costa</h2>
          <p className="font-body text-subtitle text-base leading-relaxed">
            Vila-seca tiene dos realidades muy distintas. En el núcleo de Vila-seca y en las calles del ensanche predomina la vivienda habitual de los años 60 a 80; en La Pineda, los apartamentos de veraneo de los 70 a los 90. En ambos casos hay sorpresas que conviene tener presentes antes de pedir precio:
          </p>
          <ul className="flex flex-col gap-3 text-base text-subtitle font-body pl-5 list-disc marker:text-accent">
            <li><strong className="text-dark">Tuberías de hierro galvanizado o desagües de fibrocemento</strong> en edificios antiguos. Si aparecen al abrir, hay que sustituirlos hasta el punto de conexión, y la retirada de fibrocemento exige empresa autorizada.</li>
            <li><strong className="text-dark">Baños interiores sin ventana</strong>, muy habituales en La Pineda. Necesitan un extractor con conducto que funcione; si el conducto comunitario está obstruido, la solución se complica.</li>
            <li><strong className="text-dark">Salitre y corrosión</strong>: en primera línea compensa elegir grifería, mamparas y accesorios con buen tratamiento, porque los acabados baratos se manchan en una o dos temporadas.</li>
            <li><strong className="text-dark">Bajante comunitaria deteriorada</strong>: si el desagüe del baño conecta a una bajante en mal estado, el arreglo puede implicar a la comunidad y conviene coordinarlo antes de alicatar.</li>
            <li><strong className="text-dark">Suelo con poca altura</strong> para dar pendiente a una ducha a ras de suelo, lo que obliga a rebajar o recrecer y suma horas de trabajo.</li>
          </ul>

          <h2 className="font-display font-extrabold text-[28px] md:text-[36px] text-dark mt-4">Dónde se puede ahorrar sin que se note</h2>
          <p className="font-body text-subtitle text-base leading-relaxed">
            Un presupuesto ajustado no tiene por qué significar un baño que dure poco. Lo que nunca recortamos es la impermeabilización bajo la ducha, la fontanería y la pendiente del plato: es lo que no se ve y lo que da problemas si se hace mal. Donde sí hay margen es en lo visible. Un porcelánico nacional de buena calidad cuesta mucho menos que una pieza de diseño y rinde igual. Mantener el inodoro y la ducha en su sitio ahorra fontanería y obra. Alicatar solo la zona de ducha y pintar el resto con pintura específica para baños reduce material y plazo. Y un mueble de lavabo estándar suele dar el mismo servicio que uno a medida.
          </p>
          <p className="font-body text-subtitle text-base leading-relaxed">
            En pisos de alquiler vacacional de La Pineda el criterio cambia un poco: compensa invertir en piezas resistentes y fáciles de limpiar, porque el baño se usa con mucha intensidad y cualquier avería en plena temporada sale cara. Si es tu caso, en el blog tienes una guía sobre <Link href="/blog/cuanto-cuesta-reformar-piso-turistico-vilaseca" className="text-accent underline">cuánto cuesta reformar un piso turístico</Link> con el baño dentro del conjunto.
          </p>

          <h2 className="font-display font-extrabold text-[28px] md:text-[36px] text-dark mt-4">Plazos y permisos en Vila-seca</h2>
          <p className="font-body text-subtitle text-base leading-relaxed">
            Un cambio de bañera por ducha se resuelve habitualmente en pocos días de obra. Un baño completo, entre una y dos semanas según los secados y la disponibilidad de los materiales. Si hay que mover desagües o resolver una bajante, puede alargarse algo más. Lo que más retrasa no es la obra, sino esperar a que llegue una mampara a medida o un mueble pedido tarde, así que conviene cerrar los materiales antes de empezar.
          </p>
          <p className="font-body text-subtitle text-base leading-relaxed">
            Reformar un baño sin tocar estructura ni fachada es una obra interior que en el Ajuntament de Vila-seca se tramita, por lo general, como comunicación previa u obra menor; antes de empezar te confirmamos qué trámite corresponde y la tasa e impuesto (ICIO) aplicables. También hay que avisar a la comunidad de propietarios y respetar sus horarios: en muchos edificios de La Pineda se limitan las obras ruidosas en verano, de modo que el otoño y el invierno son las mejores épocas para reformar allí.
          </p>

          <h2 className="font-display font-extrabold text-[28px] md:text-[36px] text-dark mt-4">IVA y cómo leer un presupuesto de baño</h2>
          <p className="font-body text-subtitle text-base leading-relaxed">
            Si eres un particular y usas el piso para ti (vivienda habitual o segunda residencia), la construcción o la última rehabilitación del edificio tiene más de dos años y los materiales que aporta la empresa no superan el 40 % de la base imponible, la reforma puede facturarse con el IVA reducido del 10 %. Si el piso se destina al alquiler, turístico o de larga estancia, lo habitual es el 21 %; en ese caso conviene confirmarlo con tu gestor. Pregunta siempre si el precio que te dan lleva IVA y cuál.
          </p>
          <p className="font-body text-subtitle text-base leading-relaxed">
            Un buen presupuesto de baño detalla, como mínimo: demolición y retirada de escombros, fontanería (qué se cambia y hasta dónde), electricidad e iluminación, impermeabilización, alicatado y solado con metros, sanitarios y grifería con marca o referencia, mampara, mueble y extractor. Si algo aparece como "partida alzada" sin explicación, pide que lo desglosen. Confirma también que incluye la gestión de residuos y la limpieza final.
          </p>
          <p className="font-body text-subtitle text-base leading-relaxed">
            Si el baño forma parte de una renovación más amplia, suele salir más a cuenta planificarlo dentro de una <Link href="/servicios/reformas-pisos" className="text-accent underline">reforma de piso</Link>, porque fontanería, electricidad y escombros se reparten entre varias estancias. Y si tienes vivienda en un municipio vecino, también trabajamos en <Link href="/zonas/reformas-salou" className="text-accent underline">reformas en Salou</Link> con el mismo equipo.
          </p>

          <h2 className="font-display font-extrabold text-[28px] md:text-[36px] text-dark mt-4">Preguntas rápidas</h2>
          <p className="font-body text-subtitle text-base leading-relaxed">
            <strong className="text-dark">¿Se puede alicatar encima del azulejo antiguo?</strong> A veces sí, si el soporte está firme y no hay que cambiar fontanería. Ahorra demolición, pero resta unos milímetros por pared y no permite revisar las tuberías, así que en pisos antiguos solemos desaconsejarlo.
          </p>
          <p className="font-body text-subtitle text-base leading-relaxed">
            <strong className="text-dark">¿Cuántos días estaré sin baño?</strong> Depende de la obra, pero en un cambio de bañera por ducha es cuestión de pocos días y en un baño completo, de una a dos semanas. Si es el único baño de la casa, lo planificamos para que el inodoro esté operativo el máximo tiempo posible.
          </p>
          <p className="font-body text-subtitle text-base leading-relaxed">
            <strong className="text-dark">¿Plato de ducha o ducha de obra a ras de suelo?</strong> El plato extraplano es más rápido y económico. La ducha de obra queda más integrada y es más accesible, pero necesita altura para la pendiente y una impermeabilización muy cuidada, por lo que suele costar más.
          </p>
          <p className="font-body text-subtitle text-base leading-relaxed">
            <strong className="text-dark">¿La visita para el presupuesto tiene coste?</strong> No. Venimos a ver el baño, tomamos medidas, revisamos instalaciones y te enviamos el presupuesto desglosado por escrito.
          </p>

          <p className="font-body text-subtitle text-base leading-relaxed mt-4">
            Si quieres saber cuánto costaría reformar tu baño en Vila-seca o La Pineda, llámanos al <strong className="text-dark">877 278 105</strong> o escríbenos desde la <Link href="/contacto" className="text-accent underline">página de contacto</Link>. Pasamos a verlo, te explicamos qué opciones tienes y te damos un precio cerrado antes de empezar.
          </p>
        </div>

        <section className="bg-accent px-5 py-16 md:py-20">
          <div className="mx-auto max-w-[800px] text-center flex flex-col items-center gap-4">
            <h2 className="font-display font-extrabold text-[28px] md:text-[36px] text-white leading-[1.1]">Pide presupuesto para tu baño</h2>
            <p className="font-body text-white/90 text-lg max-w-[520px]">Visitamos tu baño en Vila-seca o La Pineda y te enviamos un presupuesto desglosado por partidas, sin compromiso.</p>
            <Link href="/contacto" className="inline-flex items-center gap-2 bg-white text-accent px-7 py-3.5 rounded-full font-display font-bold text-[15px] hover:bg-beige transition-colors mt-2">
              Pide tu visita
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </Link>
          </div>
        </section>
      </article>
    </>
  );
}
