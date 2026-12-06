# Pássaro Lento · café sem pressa

Landing page de um café de bairro fictício, em React + Vite + Motion.

## Rodar

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera a pasta dist/
```

## A marca

- **Nome:** Pássaro Lento — "café sem pressa, para gente que voa devagar"
- **Mascote:** o passarinho redondo em `src/components/Bird.jsx` (pisca e bate a asa)
- **Paleta** (em `src/index.css`, variáveis `:root`):
  papel `#F6EEDF` · creme `#FBF6EC` · espresso `#2B1B14` · torra `#5A3524`
  terracota `#D9653B` · mel `#E9A93A` · sálvia `#8FA382` · rosado `#F2C6B4`
- **Tipografia:** Fraunces (títulos, com os eixos SOFT e WONK) + Instrument Sans (texto)

## Seções e animações

| Componente | O que faz |
|---|---|
| `Nav` | some ao rolar pra baixo, volta ao subir; barra de progresso de leitura |
| `Hero` | título letra a letra, blob que respira, xícara com vapor e inclinação 3D seguindo o mouse, grãos com parallax, passarinho que pousa |
| `Marquee` | faixa infinita inclinada |
| `Menu` | abas com pílula animada (`layoutId`), cards que entram e saem com layout animado |
| `Process` | linha ondulada que se desenha conforme a rolagem |
| `Stamps` | cartão fidelidade clicável com carimbo e chuva de grãos no 10º |
| `Visit` | horários + mapa ilustrado com trajeto se desenhando e pin quicando |
| `Footer` | newsletter (ainda sem backend, veja o TODO), passarinho atravessando |

Todas as animações respeitam o "reduzir movimento" do sistema (`MotionConfig reducedMotion="user"`).

## Para trocar

Textos do cardápio e preços: `src/components/Menu.jsx`.
Endereço e horários: `src/components/Visit.jsx` (o endereço é fictício).
