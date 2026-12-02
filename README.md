# StandFilipe

Stand virtual (vitrina de viaturas) do Filipe.

## Estado

Espaço reservado. Estrutura base criada, sem lógica de negócio ainda.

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
