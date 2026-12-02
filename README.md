# StandFilipe

Stand virtual de viaturas, inspirado no Standvirtual: busca com filtros, listagem em
cartões, ficha por viatura, favoritos, pedidos de informação e área de cliente/admin.

## Ligações e contactos

| O quê | Onde |
| --- | --- |
| Site (produção) | https://standfilipe.vercel.app |
| Repositório | https://github.com/filipepereira411/StandFilipe (público) |
| Projeto Vercel | `flda-2/standfilipe` |
| Telefone | [+351 928 037 083](tel:+351928037083) |
| Email | [filipepereira8708311@hotmail.com](mailto:filipepereira8708311@hotmail.com) |

Deploy automático: cada `git push` para `main` publica uma nova versão.
Publicação manual: `vercel deploy --prod`.

## Funcionalidades

- **Listagem** com pesquisa por texto, filtros (tipo, marca, preço, ano, quilómetros,
  combustível, caixa), ordenação, favoritos e estado partilhável no URL.
- **Ficha de viatura** com galeria ilustrativa, especificações, equipamento, descrição,
  simulação de mensalidade e formulário de pedido de informação.
- **Login/logout** com dois perfis:
  - **Cliente**: criar conta (registo), favoritos guardados e histórico de pedidos.
  - **Admin**: KPIs do inventário, adicionar/editar/remover viaturas, alternar destaques
    e gerir pedidos.
- **App Windows (.exe)** com o site embebido e servidor local (sem dependências).

## Contas de demonstração

| Perfil | Utilizador | Palavra-passe |
| --- | --- | --- |
| Cliente | `cliente` ou `cliente@standfilipe.pt` | `cliente` |
| Admin | `admin` ou `admin@standfilipe.pt` | `admin` |

Na página de entrada, a aba **Criar conta** permite registar um cliente novo (nome, email
e palavra-passe). A conta fica guardada no `localStorage` deste browser, tal como a sessão.

> **Aviso de segurança**: não há backend. Contas, sessão, pedidos e alterações ao
> inventário ficam em `localStorage` do browser (ficheiro do projeto é o mesmo em todos
> os dispositivos). Isto serve para demonstrar os fluxos; produção exige servidor com
> sessões, hash de palavras-passe (bcrypt/argon2), HTTPS e validação no servidor.

## Estrutura

```
StandFilipe/
  index.html          # listagem + busca + filtros
  viatura.html        # ficha de viatura
  login.html          # entrar / criar conta (cliente/admin)
  conta.html          # área de cliente
  admin.html          # painel de administração
  css/estilos.css     # estilos
  js/comum.js         # utilidades, SVG, favoritos, avisos
  js/auth.js          # sessão, contas demo, pedidos, cabeçalho
  js/dados.js         # catálogo base (20 viaturas)
  js/inventario.js    # alterações locais ao catálogo
  js/app.js           # listagem e filtros
  js/viatura.js       # ficha e pedido de informação
  js/login.js         # formulário de entrada
  js/conta.js         # área de cliente
  js/admin.js         # painel de administração
  img/favicon.svg
  StandFilipe.cs      # servidor HTTP local (C#/.NET Framework)
  build-exe.ps1       # compila o .exe com os ficheiros embebidos
  download/StandFilipe.exe
```

## Aplicação Windows (.exe)

`download/StandFilipe.exe` é um executável real (C#/.NET Framework, sem dependências)
com o site embebido. Serve em `127.0.0.1` e abre o browser.

```powershell
cd "C:\Users\JCPereira\Desktop\Filipe Pereira\StandFilipe"
.\download\StandFilipe.exe                  # porta livre + browser
.\download\StandFilipe.exe --port 8080      # porta fixa
.\download\StandFilipe.exe --no-browser     # sem abrir browser
.\download\StandFilipe.exe --launcher       # abre o index.html ao lado do exe
```

Recompilar depois de alterar HTML/CSS/JS:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\build-exe.ps1
```

O `.exe` também está publicado em `/download/StandFilipe.exe` (link no rodapé do site).

## Arrancar em desenvolvimento

Abrir `index.html` diretamente ou servir a pasta:

```powershell
cd "C:\Users\JCPereira\Desktop\Filipe Pereira\StandFilipe"
npx --yes serve .
```

## Regras

- Projeto **isolado**: vive só nesta pasta. Não depende de `C:\Users\JCPereira` nem de
  outros projetos em `Desktop\Filipe Pereira`.
- Sem dependências: HTML/CSS/JS puro. Se um dia precisar de servidor real, seguir o
  modelo de `Servidores\www.filipe.com` (Node sem pacotes externos).
- HTML sem JS/CSS inline; todo o comportamento em `js/*.js` com `defer`.
- Imagens são silhuetas SVG geradas em JS: funcionam offline e dentro do `.exe`.
- Os dados de demonstração não são reais; substituir `js/dados.js` por dados reais.
