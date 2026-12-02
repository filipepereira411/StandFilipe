// StandFilipe Desktop - servidor local com o site embebido.
// Compila com o csc.exe do .NET Framework (ver build-exe.ps1).
// Uso:
//   StandFilipe.exe                 escolhe porta livre, serve e abre o browser
//   StandFilipe.exe --port 8080     porta fixa
//   StandFilipe.exe --no-browser    nao abre o browser
//   StandFilipe.exe --launcher      abre o index.html que estiver ao lado do exe
using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.Net;
using System.Net.Sockets;
using System.Reflection;
using System.Text;
using System.Threading;

internal static class StandFilipeDesktop
{
    private const string ResourcePrefix = "sf.";
    private const string ExeFileName = "StandFilipe.exe";

    private static readonly Dictionary<string, byte[]> Cache = new Dictionary<string, byte[]>();
    private static readonly object CacheLock = new object();

    [STAThread]
    private static int Main(string[] args)
    {
        bool launcherOnly = false;
        bool noBrowser = false;
        int fixedPort = 0;

        for (int i = 0; i < args.Length; i++)
        {
            string arg = args[i];
            if (string.Equals(arg, "--launcher", StringComparison.OrdinalIgnoreCase))
                launcherOnly = true;
            else if (string.Equals(arg, "--no-browser", StringComparison.OrdinalIgnoreCase))
                noBrowser = true;
            else if (string.Equals(arg, "--port", StringComparison.OrdinalIgnoreCase) && i + 1 < args.Length)
            {
                int parsed;
                if (int.TryParse(args[++i], out parsed) && parsed > 0 && parsed < 65536) fixedPort = parsed;
            }
            else if (string.Equals(arg, "--help", StringComparison.OrdinalIgnoreCase) || string.Equals(arg, "-h", StringComparison.OrdinalIgnoreCase))
            {
                Console.WriteLine("StandFilipe - stand virtual (servidor local)");
                Console.WriteLine("  --port N        porta fixa (por omissao: porta livre)");
                Console.WriteLine("  --no-browser    nao abrir o browser");
                Console.WriteLine("  --launcher      abrir o index.html ao lado do exe");
                return 0;
            }
        }

        if (launcherOnly)
        {
            string ficheiro = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "index.html");
            if (!File.Exists(ficheiro))
            {
                Console.WriteLine("index.html nao encontrado ao lado do executavel.");
                return 1;
            }
            Console.WriteLine("A abrir " + ficheiro);
            OpenBrowser(new Uri(ficheiro).AbsoluteUri);
            return 0;
        }

        int port = fixedPort > 0 ? fixedPort : FindFreePort();
        string url = "http://127.0.0.1:" + port + "/";

        TcpListener servidor;
        try
        {
            servidor = new TcpListener(IPAddress.Loopback, port);
            servidor.Start();
        }
        catch (Exception erro)
        {
            Console.WriteLine("Nao foi possivel abrir a porta " + port + ": " + erro.Message);
            Console.WriteLine("Tente: StandFilipe.exe --port 8080");
            return 1;
        }

        Console.Title = "StandFilipe - Servidor local";
        Console.WriteLine("StandFilipe - stand virtual (HTML/CSS/JS embebidos)");
        Console.WriteLine("Servidor local: " + url);
        Console.WriteLine("Feche esta janela ou prima Ctrl+C para parar.");
        Console.WriteLine();

        if (!noBrowser) OpenBrowser(url);

        try
        {
            while (true)
            {
                TcpClient cliente = servidor.AcceptTcpClient();
                ThreadPool.QueueUserWorkItem(new WaitCallback(AtenderCliente), cliente);
            }
        }
        catch (SocketException)
        {
            return 0;
        }
        finally
        {
            servidor.Stop();
        }
    }

    private static void OpenBrowser(string url)
    {
        try
        {
            Process.Start(new ProcessStartInfo(url) { UseShellExecute = true });
        }
        catch (Exception erro)
        {
            Console.WriteLine("Nao foi possivel abrir o browser: " + erro.Message);
        }
    }

    private static int FindFreePort()
    {
        TcpListener sonda = new TcpListener(IPAddress.Loopback, 0);
        sonda.Start();
        int port = ((IPEndPoint)sonda.LocalEndpoint).Port;
        sonda.Stop();
        return port;
    }

    private static void AtenderCliente(object estado)
    {
        TcpClient cliente = (TcpClient)estado;
        try
        {
            cliente.ReceiveTimeout = 10000;
            cliente.SendTimeout = 10000;
            NetworkStream fluxo = cliente.GetStream();

            byte[] buffer = new byte[8192];
            StringBuilder pedido = new StringBuilder();
            int total = 0;
            while (total < 65536)
            {
                int lidos = fluxo.Read(buffer, 0, buffer.Length);
                if (lidos <= 0) break;
                total += lidos;
                pedido.Append(Encoding.ASCII.GetString(buffer, 0, lidos));
                if (pedido.ToString().IndexOf("\r\n\r\n", StringComparison.Ordinal) >= 0) break;
            }

            string primeiraLinha = pedido.ToString().Split('\n')[0].Trim();
            string[] partes = primeiraLinha.Split(' ');
            bool isHead = partes.Length > 0 && string.Equals(partes[0], "HEAD", StringComparison.OrdinalIgnoreCase);
            string caminho = partes.Length > 1 ? partes[1] : "/";

            int interr = caminho.IndexOf('?');
            if (interr >= 0) caminho = caminho.Substring(0, interr);
            caminho = Uri.UnescapeDataString(caminho).Trim('/').ToLowerInvariant();
            if (caminho.Length == 0) caminho = "index.html";

            byte[] corpo;
            string tipo;
            bool download;
            if (Resolver(caminho, out corpo, out tipo, out download))
                Enviar(fluxo, "200 OK", tipo, corpo, download, isHead);
            else if (caminho.IndexOf('.') == -1 && !caminho.StartsWith("api/"))
                Enviar(fluxo, "200 OK", "text/html; charset=utf-8", ReadResource("index.html"), false, isHead);
            else
                Enviar(fluxo, "404 Not Found", "text/html; charset=utf-8", PaginaNaoEncontrada(), false, isHead);
        }
        catch (Exception erro)
        {
            Console.WriteLine("Erro no pedido: " + erro.Message);
        }
        finally
        {
            try { cliente.Close(); }
            catch { /* ignorar */ }
        }
    }

    private static bool Resolver(string caminho, out byte[] corpo, out string tipo, out bool download)
    {
        corpo = null;
        tipo = "application/octet-stream";
        download = false;

        switch (caminho)
        {
            case "index.html":
                corpo = ReadResource("index.html"); tipo = "text/html; charset=utf-8"; break;
            case "viatura.html":
                corpo = ReadResource("viatura.html"); tipo = "text/html; charset=utf-8"; break;
            case "login.html":
                corpo = ReadResource("login.html"); tipo = "text/html; charset=utf-8"; break;
            case "conta.html":
                corpo = ReadResource("conta.html"); tipo = "text/html; charset=utf-8"; break;
            case "admin.html":
                corpo = ReadResource("admin.html"); tipo = "text/html; charset=utf-8"; break;
            case "css/estilos.css":
            case "estilos.css":
                corpo = ReadResource("estilos.css"); tipo = "text/css; charset=utf-8"; break;
            case "js/comum.js": corpo = ReadResource("comum.js"); tipo = "application/javascript; charset=utf-8"; break;
            case "js/auth.js": corpo = ReadResource("auth.js"); tipo = "application/javascript; charset=utf-8"; break;
            case "js/dados.js": corpo = ReadResource("dados.js"); tipo = "application/javascript; charset=utf-8"; break;
            case "js/inventario.js": corpo = ReadResource("inventario.js"); tipo = "application/javascript; charset=utf-8"; break;
            case "js/app.js": corpo = ReadResource("app.js"); tipo = "application/javascript; charset=utf-8"; break;
            case "js/viatura.js": corpo = ReadResource("viatura.js"); tipo = "application/javascript; charset=utf-8"; break;
            case "js/login.js": corpo = ReadResource("login.js"); tipo = "application/javascript; charset=utf-8"; break;
            case "js/conta.js": corpo = ReadResource("conta.js"); tipo = "application/javascript; charset=utf-8"; break;
            case "js/admin.js": corpo = ReadResource("admin.js"); tipo = "application/javascript; charset=utf-8"; break;
            case "img/favicon.svg":
            case "favicon.svg":
            case "favicon.ico":
                corpo = ReadResource("favicon.svg"); tipo = "image/svg+xml"; break;
            case "download/standfilipe.exe":
            case "standfilipe.exe":
                corpo = ReadSelf(); tipo = "application/octet-stream"; download = true; break;
        }
        return corpo != null;
    }

    private static byte[] PaginaNaoEncontrada()
    {
        string html =
            "<!DOCTYPE html><html lang=\"pt-PT\"><head><meta charset=\"utf-8\">" +
            "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">" +
            "<title>404 - StandFilipe</title>" +
            "<style>body{font-family:system-ui,Segoe UI,Arial,sans-serif;background:#f3f6f9;color:#121a24;" +
            "display:grid;place-items:center;min-height:100vh;margin:0;text-align:center}" +
            "a{display:inline-block;margin-top:1rem;background:#0b2a4a;color:#fff;padding:.7rem 1.2rem;" +
            "border-radius:999px;text-decoration:none}</style></head>" +
            "<body><div><h1>404</h1><p>Pagina nao encontrada.</p>" +
            "<a href=\"/\">Voltar ao StandFilipe</a></div></body></html>";
        return Encoding.UTF8.GetBytes(html);
    }

    private static void Enviar(NetworkStream fluxo, string estado, string tipo, byte[] corpo, bool download, bool isHead)
    {
        StringBuilder cabecalhos = new StringBuilder();
        cabecalhos.Append("HTTP/1.1 ").Append(estado).Append("\r\n");
        cabecalhos.Append("Content-Type: ").Append(tipo).Append("\r\n");
        cabecalhos.Append("Content-Length: ").Append(corpo.Length).Append("\r\n");
        cabecalhos.Append("Cache-Control: no-store\r\n");
        cabecalhos.Append("X-Content-Type-Options: nosniff\r\n");
        cabecalhos.Append("Connection: close\r\n");
        if (download)
            cabecalhos.Append("Content-Disposition: attachment; filename=\"").Append(ExeFileName).Append("\"\r\n");
        cabecalhos.Append("\r\n");

        byte[] cabecalho = Encoding.ASCII.GetBytes(cabecalhos.ToString());
        fluxo.Write(cabecalho, 0, cabecalho.Length);
        if (!isHead) fluxo.Write(corpo, 0, corpo.Length);
        fluxo.Flush();
    }

    private static byte[] ReadResource(string nome)
    {
        lock (CacheLock)
        {
            byte[] emCache;
            if (Cache.TryGetValue(nome, out emCache)) return emCache;
        }

        Assembly assembly = Assembly.GetExecutingAssembly();
        using (Stream fluxo = assembly.GetManifestResourceStream(ResourcePrefix + nome))
        {
            if (fluxo == null) return null;
            using (MemoryStream memoria = new MemoryStream())
            {
                fluxo.CopyTo(memoria);
                byte[] dados = memoria.ToArray();
                lock (CacheLock) { Cache[nome] = dados; }
                return dados;
            }
        }
    }

    private static byte[] ReadSelf()
    {
        string ficheiro = Assembly.GetExecutingAssembly().Location;
        using (FileStream fluxo = new FileStream(ficheiro, FileMode.Open, FileAccess.Read, FileShare.ReadWrite))
        using (MemoryStream memoria = new MemoryStream())
        {
            fluxo.CopyTo(memoria);
            return memoria.ToArray();
        }
    }
}
