/**
 * Logo do Marcaí, desenhado em SVG dentro da página para herdar as cores do tema.
 * O "m" tem a última perna virando um check; no logotipo, o acento do "í" é o mesmo check.
 * Os caminhos vêm do pacote do handoff (logo/*.svg): o nome está em curvas, sem depender de fonte.
 */

/** Variante do logo: símbolo + nome, só o símbolo ou só o nome. */
export type VarianteMarca = "horizontal" | "simbolo" | "logotipo";
/** Tom: padrão em fundo claro, escuro em fundo grafite, mono numa cor só (a do texto em volta). */
export type TomMarca = "padrao" | "escuro" | "mono";

const PERNAS_DO_M = "M8 78 V40 C8 28 15 22 25 22 C35 22 41 28 41 40 V78 M41 40 C41 28 48 22 58 22 C68 22 74 28 74 40 V62";
const CHECK_DO_M = "M74 61 V78 L93 49";
const ACENTO_DO_I = "M5404.5 -1454.1 L5537.6 -1321.0 L5875.5 -1761.3";
const NOME =
  "M97.0 0V-1118H348.0V-927H362.0Q397.0 -1023 478.0 -1077.5Q559.0 -1132 670.0 -1132Q784.0 -1132 862.0 -1077.0Q940.0 -1022 971.0 -927H983.0Q1021.0 -1020 1109.0 -1076.0Q1197.0 -1132 1319.0 -1132Q1473.0 -1132 1570.5 -1034.5Q1668.0 -937 1668.0 -750V0H1404.0V-710Q1404.0 -813 1348.5 -861.5Q1293.0 -910 1213.0 -910Q1118.0 -910 1065.0 -850.5Q1012.0 -791 1012.0 -698V0H752.0V-720Q752.0 -807 701.0 -858.5Q650.0 -910 566.0 -910Q509.0 -910 462.0 -881.0Q415.0 -852 387.5 -800.0Q360.0 -748 360.0 -680V0Z M2091.84 23Q1984.84 23 1899.84 -15.5Q1814.84 -54 1765.84 -129.0Q1716.84 -204 1716.84 -314Q1716.84 -408 1751.84 -470.0Q1786.84 -532 1847.34 -569.0Q1907.84 -606 1983.8400000000001 -625.5Q2059.84 -645 2140.84 -653Q2239.84 -664 2300.84 -672.0Q2361.84 -680 2389.34 -698.0Q2416.84 -716 2416.84 -754V-759Q2416.84 -840 2368.84 -885.0Q2320.84 -930 2228.84 -930Q2131.84 -930 2075.34 -888.0Q2018.84 -846 1998.84 -789L1753.84 -824Q1782.84 -926 1849.84 -994.5Q1916.84 -1063 2013.3400000000001 -1097.5Q2109.84 -1132 2226.84 -1132Q2306.84 -1132 2386.84 -1113.5Q2466.84 -1095 2533.84 -1051.0Q2600.84 -1007 2640.84 -933.0Q2680.84 -859 2680.84 -748V0H2427.84V-154H2419.84Q2395.84 -108 2352.34 -67.5Q2308.84 -27 2244.34 -2.0Q2179.84 23 2091.84 23ZM2158.84 -171Q2238.84 -171 2296.84 -202.5Q2354.84 -234 2386.84 -286.5Q2418.84 -339 2418.84 -401V-532Q2405.84 -522 2376.84 -513.5Q2347.84 -505 2310.84 -498.0Q2273.84 -491 2238.34 -486.0Q2202.84 -481 2176.84 -478Q2117.84 -470 2071.34 -451.5Q2024.84 -433 1997.84 -401.0Q1970.84 -369 1970.84 -318Q1970.84 -245 2023.8400000000001 -208.0Q2076.84 -171 2158.84 -171Z M2783.68 0V-1118H3038.68V-930H3050.68Q3080.68 -1028 3155.68 -1080.5Q3230.68 -1133 3326.68 -1133Q3347.68 -1133 3375.18 -1131.0Q3402.68 -1129 3420.68 -1126V-884Q3403.68 -890 3367.68 -894.0Q3331.68 -898 3298.68 -898Q3225.68 -898 3168.68 -867.0Q3111.68 -836 3079.18 -782.0Q3046.68 -728 3046.68 -656V0Z M3868.52 22Q3701.52 22 3581.52 -51.5Q3461.52 -125 3397.52 -255.0Q3333.52 -385 3333.52 -554Q3333.52 -725 3398.52 -855.0Q3463.52 -985 3583.52 -1058.5Q3703.52 -1132 3866.52 -1132Q4003.52 -1132 4108.52 -1082.0Q4213.52 -1032 4276.02 -941.5Q4338.52 -851 4347.52 -730H4095.52Q4085.52 -784 4056.52 -827.0Q4027.52 -870 3981.02 -895.0Q3934.52 -920 3870.52 -920Q3789.52 -920 3729.02 -876.5Q3668.52 -833 3634.52 -752.0Q3600.52 -671 3600.52 -558Q3600.52 -444 3633.52 -361.5Q3666.52 -279 3727.52 -234.5Q3788.52 -190 3870.52 -190Q3957.52 -190 4018.02 -241.0Q4078.52 -292 4095.52 -382H4347.52Q4338.52 -263 4277.52 -172.0Q4216.52 -81 4112.52 -29.5Q4008.52 22 3868.52 22Z M4719.36 23Q4612.36 23 4527.36 -15.5Q4442.36 -54 4393.36 -129.0Q4344.36 -204 4344.36 -314Q4344.36 -408 4379.36 -470.0Q4414.36 -532 4474.86 -569.0Q4535.36 -606 4611.36 -625.5Q4687.36 -645 4768.36 -653Q4867.36 -664 4928.36 -672.0Q4989.36 -680 5016.86 -698.0Q5044.36 -716 5044.36 -754V-759Q5044.36 -840 4996.36 -885.0Q4948.36 -930 4856.36 -930Q4759.36 -930 4702.86 -888.0Q4646.36 -846 4626.36 -789L4381.36 -824Q4410.36 -926 4477.36 -994.5Q4544.36 -1063 4640.86 -1097.5Q4737.36 -1132 4854.36 -1132Q4934.36 -1132 5014.36 -1113.5Q5094.36 -1095 5161.36 -1051.0Q5228.36 -1007 5268.36 -933.0Q5308.36 -859 5308.36 -748V0H5055.36V-154H5047.36Q5023.36 -108 4979.86 -67.5Q4936.36 -27 4871.86 -2.0Q4807.36 23 4719.36 23ZM4786.36 -171Q4866.36 -171 4924.36 -202.5Q4982.36 -234 5014.36 -286.5Q5046.36 -339 5046.36 -401V-532Q5033.36 -522 5004.36 -513.5Q4975.36 -505 4938.36 -498.0Q4901.36 -491 4865.86 -486.0Q4830.36 -481 4804.36 -478Q4745.36 -470 4698.86 -451.5Q4652.36 -433 4625.36 -401.0Q4598.36 -369 4598.36 -318Q4598.36 -245 4651.36 -208.0Q4704.36 -171 4786.36 -171Z M5411.2 0V-1118H5674.2V0Z";

const CAIXA: Record<VarianteMarca, string> = {
  horizontal: "0 0 8908 2316",
  simbolo: "0 0 100 100",
  logotipo: "0 0 6208 2545",
};

/** Grafite e check de cada tom. No escuro, o check clareia para manter o contraste sobre o grafite. */
const CORES: Record<TomMarca, { traco: string; check: string }> = {
  padrao: { traco: "currentColor", check: "var(--accent)" },
  escuro: { traco: "var(--dark-text)", check: "#5ec4b6" },
  mono: { traco: "currentColor", check: "currentColor" },
};

function Simbolo({ traco, check }: { traco: string; check: string }) {
  return (
    <>
      <path d={PERNAS_DO_M} stroke={traco} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={CHECK_DO_M} stroke={check} strokeWidth="11" strokeLinejoin="round" fill="none" />
      <circle cx="93" cy="49" r="5.5" fill={check} />
    </>
  );
}

function Nome({ traco, check }: { traco: string; check: string }) {
  return (
    <>
      <path d={NOME} fill={traco} />
      <path d={ACENTO_DO_I} stroke={check} strokeWidth="174.1" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>
  );
}

/** O desenho do logo. O tamanho vem da altura em `className` (ex.: h-7); a largura acompanha. */
export function MarcaMarcai({
  variante = "horizontal",
  tom = "padrao",
  className = "h-7",
}: {
  variante?: VarianteMarca;
  tom?: TomMarca;
  className?: string;
}) {
  const cores = CORES[tom];
  return (
    <svg aria-hidden viewBox={CAIXA[variante]} className={`w-auto shrink-0 ${className}`}>
      {variante === "horizontal" && (
        <>
          <g transform="translate(111.69 410.25) scale(20.85821)">
            <Simbolo {...cores} />
          </g>
          <g transform="translate(2781.13 2012.16)">
            <Nome {...cores} />
          </g>
        </>
      )}
      {variante === "simbolo" && <Simbolo {...cores} />}
      {variante === "logotipo" && (
        <g transform="translate(122.88 1971.2)">
          <Nome {...cores} />
        </g>
      )}
    </svg>
  );
}
