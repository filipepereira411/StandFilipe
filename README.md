# StandFilipe

Stand virtual (vitrina de viaturas) do Filipe.

## Estado

Estrutura base criada e publicada, sem lógica de negócio ainda.

## Ligações

| O quê | Onde |
| --- | --- |
| Site (produção) | https://standfilipe.vercel.app |
| Repositório | https://github.com/filipepereira411/StandFilipe (público) |
| Projeto Vercel | `flda-2/standfilipe` |

Deploy automático: cada `git push` para `main` publica uma nova versão.
Publicação manual: `vercel deploy --prod`.

## Estrutura

```
StandFilipe/
  index.html      # página pública do stand
  css/styles.css  # estilos
  js/main.js      # script da página
  data/           # dados locais (JSON), ignorado no git
```

## Regras

- Projeto **isolado**: vive só nesta pasta. Não depende de `C:\Users\JCPereira`
  nem de outros projetos em `Desktop\Filipe Pereira`.
- Sem dependências: HTML/CSS/JS puro. Se precisar de servidor, seguir o modelo
  de `Servidores\www.filipe.com` (Node sem pacotes externos).
- HTML sem JS/CSS inline (compatível com CSP restritiva).
- Pasta `data/` fica fora do git por conter dados reais.

## Arrancar

Abrir `index.html` diretamente, ou servir a pasta:

```powershell
cd "C:\Users\JCPereira\Desktop\Filipe Pereira\StandFilipe"
npx --yes serve .
```
