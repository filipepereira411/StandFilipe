"use strict";

/*
 * Catálogo de demonstração do StandFilipe.
 * Substituir por dados reais mantendo os mesmos campos.
 */
window.VIATURAS = [
  {
    id: "renault-clio-1-0-tce-iconic",
    marca: "Renault", modelo: "Clio", versao: "1.0 TCe Iconic",
    preco: 13950, ano: 2021, mes: 6, km: 62000,
    combustivel: "Gasolina", caixa: "Manual", potencia: 90, cilindrada: 999,
    carrocaria: "Citadino", tipo: "citadino", cor: "Branco",
    portas: 5, lugares: 5, localidade: "Lisboa", distrito: "Lisboa",
    estado: "Usado", origem: "Nacional", garantia: "18 meses",
    matricula: "AB-12-CD", data: "2026-11-28", destaque: true,
    equipamento: ["Ar condicionado", "Ecrã multimédia 7 polegadas", "Câmara traseira", "Sensores de estacionamento", "Cruise control", "Bluetooth"],
    descricao: "Clio de uso urbano, sempre em garagem e com revisões na marca. Pneus recentes e inspeção válida até 2027."
  },
  {
    id: "peugeot-208-1-2-puretech-allure",
    marca: "Peugeot", modelo: "208", versao: "1.2 PureTech Allure",
    preco: 16400, ano: 2022, mes: 3, km: 41500,
    combustivel: "Gasolina", caixa: "Manual", potencia: 100, cilindrada: 1199,
    carrocaria: "Citadino", tipo: "citadino", cor: "Cinzento",
    portas: 5, lugares: 5, localidade: "Porto", distrito: "Porto",
    estado: "Usado", origem: "Nacional", garantia: "18 meses",
    matricula: "CD-34-EF", data: "2026-11-26", destaque: false,
    equipamento: ["Ar condicionado automático", "i-Cockpit 3D", "Apple CarPlay", "Câmara traseira", "Faróis LED", "Sensores de estacionamento"],
    descricao: "208 Allure com interior impecável e um único proprietário. Consumos baixos e ideal para o dia a dia."
  },
  {
    id: "volkswagen-golf-2-0-tdi-life",
    marca: "Volkswagen", modelo: "Golf", versao: "2.0 TDI Life",
    preco: 19900, ano: 2020, mes: 9, km: 98000,
    combustivel: "Diesel", caixa: "Manual", potencia: 115, cilindrada: 1968,
    carrocaria: "Compacto", tipo: "citadino", cor: "Cinzento",
    portas: 5, lugares: 5, localidade: "Lisboa", distrito: "Lisboa",
    estado: "Usado", origem: "Nacional", garantia: "18 meses",
    matricula: "GH-56-IJ", data: "2026-11-22", destaque: false,
    equipamento: ["Ar condicionado", "Digital Cockpit", "Adaptive Cruise Control", "Sensores de estacionamento", "Faróis LED", "Bluetooth"],
    descricao: "Golf VII com histórico de manutenção completo e distribuição feita. Bom para quem faz muitos quilómetros."
  },
  {
    id: "bmw-serie-3-320d-advantage",
    marca: "BMW", modelo: "Série 3", versao: "320d Advantage",
    preco: 27500, ano: 2019, mes: 4, km: 112000,
    combustivel: "Diesel", caixa: "Automática", potencia: 190, cilindrada: 1995,
    carrocaria: "Berlina", tipo: "berlina", cor: "Preto",
    portas: 4, lugares: 5, localidade: "Lisboa", distrito: "Lisboa",
    estado: "Usado", origem: "Nacional", garantia: "12 meses",
    matricula: "KL-78-MN", data: "2026-11-20", destaque: true,
    equipamento: ["Estofos em pele", "Navegação", "Câmara traseira", "Sensores frente e trás", "Cruise control", "Bancos aquecidos"],
    descricao: "Série 3 bem equipada, com livro de revisões e pneus novos. Conforto de estrada acima da média."
  },
  {
    id: "mercedes-c-220-d-amg-line",
    marca: "Mercedes-Benz", modelo: "Classe C", versao: "C 220 d AMG Line",
    preco: 38900, ano: 2021, mes: 7, km: 74000,
    combustivel: "Diesel", caixa: "Automática", potencia: 194, cilindrada: 1950,
    carrocaria: "Berlina", tipo: "berlina", cor: "Cinzento",
    portas: 4, lugares: 5, localidade: "Faro", distrito: "Faro",
    estado: "Usado", origem: "Nacional", garantia: "24 meses",
    matricula: "OP-90-QR", data: "2026-11-18", destaque: true,
    equipamento: ["Pacote AMG Line", "Estofos em pele", "Tejadilho panorâmico", "Navegação", "Câmara 360º", "Bancos aquecidos"],
    descricao: "Classe C AMG Line com aspeto desportivo e interiores cuidados. Revisões sempre na marca."
  },
  {
    id: "audi-a3-35-tfsi-s-line",
    marca: "Audi", modelo: "A3", versao: "Sportback 35 TFSI S line",
    preco: 31750, ano: 2022, mes: 5, km: 39000,
    combustivel: "Gasolina", caixa: "Automática", potencia: 150, cilindrada: 1498,
    carrocaria: "Compacto", tipo: "citadino", cor: "Azul",
    portas: 5, lugares: 5, localidade: "Braga", distrito: "Braga",
    estado: "Usado", origem: "Nacional", garantia: "24 meses",
    matricula: "ST-11-UV", data: "2026-11-24", destaque: true,
    equipamento: ["Pacote S line", "Virtual Cockpit", "Apple CarPlay e Android Auto", "Faróis Matrix LED", "Sensores de estacionamento", "Climatização bizona"],
    descricao: "A3 Sportback S line praticamente novo, com garantia de fábrica até 2027. Sem sinais de uso."
  },
  {
    id: "toyota-yaris-1-5-hybrid-comfort",
    marca: "Toyota", modelo: "Yaris", versao: "1.5 Hybrid Comfort",
    preco: 18900, ano: 2023, mes: 2, km: 18500,
    combustivel: "Híbrido", caixa: "Automática", potencia: 116, cilindrada: 1490,
    carrocaria: "Citadino", tipo: "citadino", cor: "Prata",
    portas: 5, lugares: 5, localidade: "Coimbra", distrito: "Coimbra",
    estado: "Usado", origem: "Nacional", garantia: "24 meses",
    matricula: "WX-22-YZ", data: "2026-11-27", destaque: false,
    equipamento: ["Sistema híbrido", "Caixa automática e-CVT", "Câmara traseira", "Apple CarPlay", "Faróis LED", "Cruise control adaptativo"],
    descricao: "Yaris híbrido com consumos na ordem dos 4 l/100 km. Bateria com garantia até 2033."
  },
  {
    id: "dacia-duster-1-3-tce-comfort",
    marca: "Dacia", modelo: "Duster", versao: "1.3 TCe Comfort",
    preco: 15900, ano: 2021, mes: 8, km: 55000,
    combustivel: "Gasolina", caixa: "Manual", potencia: 130, cilindrada: 1332,
    carrocaria: "SUV", tipo: "suv", cor: "Laranja",
    portas: 5, lugares: 5, localidade: "Setúbal", distrito: "Setúbal",
    estado: "Usado", origem: "Nacional", garantia: "18 meses",
    matricula: "AB-33-CD", data: "2026-11-16", destaque: false,
    equipamento: ["Ar condicionado", "Câmara traseira", "Barras de tejadilho", "Cruise control", "Bluetooth", "Jantes de liga leve"],
    descricao: "SUV robusto e económico, com espaço de sobra para a família. Ideal para estrada e caminhos de terra."
  },
  {
    id: "nissan-qashqai-1-3-dig-t-acenta",
    marca: "Nissan", modelo: "Qashqai", versao: "1.3 DIG-T Acenta",
    preco: 24500, ano: 2022, mes: 1, km: 47000,
    combustivel: "Gasolina", caixa: "Manual", potencia: 140, cilindrada: 1332,
    carrocaria: "SUV", tipo: "suv", cor: "Branco",
    portas: 5, lugares: 5, localidade: "Porto", distrito: "Porto",
    estado: "Usado", origem: "Nacional", garantia: "18 meses",
    matricula: "EF-44-GH", data: "2026-11-23", destaque: true,
    equipamento: ["Navegação", "Câmara 360º", "Sensores de estacionamento", "Ar condicionado automático", "Faróis LED", "Apple CarPlay"],
    descricao: "Qashqai de terceira geração, muito confortável e com equipamento completo. Um dono, sem acidentes."
  },
  {
    id: "tesla-model-3-long-range",
    marca: "Tesla", modelo: "Model 3", versao: "Long Range AWD",
    preco: 32900, ano: 2022, mes: 10, km: 36000,
    combustivel: "Elétrico", caixa: "Automática", potencia: 440, cilindrada: 0,
    carrocaria: "Berlina", tipo: "berlina", cor: "Branco",
    portas: 4, lugares: 5, localidade: "Lisboa", distrito: "Lisboa",
    estado: "Usado", origem: "Importado", garantia: "24 meses",
    matricula: "IJ-55-KL", data: "2026-11-29", destaque: true,
    equipamento: ["Autopilot", "Tejadilho panorâmico", "Ecrã central 15 polegadas", "Bancos aquecidos", "Bomba de calor", "Carregador de 11 kW"],
    descricao: "Model 3 Long Range com 78% de saúde de bateria. Autonomia real acima dos 500 km em estrada."
  },
  {
    id: "ford-puma-1-0-ecoboost-st-line",
    marca: "Ford", modelo: "Puma", versao: "1.0 EcoBoost ST-Line",
    preco: 23400, ano: 2023, mes: 4, km: 21000,
    combustivel: "Gasolina", caixa: "Manual", potencia: 125, cilindrada: 999,
    carrocaria: "SUV", tipo: "suv", cor: "Cinzento",
    portas: 5, lugares: 5, localidade: "Aveiro", distrito: "Aveiro",
    estado: "Usado", origem: "Nacional", garantia: "24 meses",
    matricula: "MN-66-OP", data: "2026-11-25", destaque: false,
    equipamento: ["Pacote ST-Line", "Ecrã SYNC 3", "Câmara traseira", "Sensores de estacionamento", "Volante aquecido", "Faróis LED"],
    descricao: "Puma ST-Line com bagageira MegaBox e condução divertida. Ainda com garantia de fábrica."
  },
  {
    id: "seat-ibiza-1-0-tsi-fr",
    marca: "Seat", modelo: "Ibiza", versao: "1.0 TSI FR",
    preco: 15750, ano: 2021, mes: 11, km: 58000,
    combustivel: "Gasolina", caixa: "Manual", potencia: 110, cilindrada: 999,
    carrocaria: "Citadino", tipo: "citadino", cor: "Vermelho",
    portas: 5, lugares: 5, localidade: "Leiria", distrito: "Leiria",
    estado: "Usado", origem: "Nacional", garantia: "18 meses",
    matricula: "QR-77-ST", data: "2026-11-14", destaque: false,
    equipamento: ["Pacote FR", "Ecrã multimédia", "Apple CarPlay", "Sensores traseiros", "Ar condicionado", "Jantes 17 polegadas"],
    descricao: "Ibiza FR com aspeto desportivo e mecânica 1.0 TSI fiável. Revisão feita em outubro."
  },
  {
    id: "opel-corsa-1-2-edition",
    marca: "Opel", modelo: "Corsa", versao: "1.2 Edition",
    preco: 14900, ano: 2022, mes: 6, km: 33000,
    combustivel: "Gasolina", caixa: "Manual", potencia: 75, cilindrada: 1199,
    carrocaria: "Citadino", tipo: "citadino", cor: "Azul",
    portas: 5, lugares: 5, localidade: "Viseu", distrito: "Viseu",
    estado: "Usado", origem: "Nacional", garantia: "18 meses",
    matricula: "UV-88-WX", data: "2026-11-12", destaque: false,
    equipamento: ["Ar condicionado", "Ecrã tátil", "Câmara traseira", "Cruise control", "Bluetooth", "Faróis LED"],
    descricao: "Corsa económico e fácil de conduzir, com poucos quilómetros. Perfeito para primeira viatura."
  },
  {
    id: "volvo-xc40-recharge-t4",
    marca: "Volvo", modelo: "XC40", versao: "Recharge T4 Momentum",
    preco: 29900, ano: 2021, mes: 5, km: 61000,
    combustivel: "Híbrido", caixa: "Automática", potencia: 211, cilindrada: 1477,
    carrocaria: "SUV", tipo: "suv", cor: "Preto",
    portas: 5, lugares: 5, localidade: "Lisboa", distrito: "Lisboa",
    estado: "Usado", origem: "Nacional", garantia: "18 meses",
    matricula: "YZ-99-AB", data: "2026-11-21", destaque: false,
    equipamento: ["Híbrido plug-in", "Piloto assistido", "Ecrã vertical 9 polegadas", "Câmara traseira", "Bancos aquecidos", "Carregamento rápido"],
    descricao: "XC40 híbrido plug-in com autonomia elétrica para a semana. Segurança Volvo em primeiro lugar."
  },
  {
    id: "citroen-c3-1-2-puretech-shine",
    marca: "Citroën", modelo: "C3", versao: "1.2 PureTech Shine",
    preco: 15200, ano: 2022, mes: 9, km: 29500,
    combustivel: "Gasolina", caixa: "Manual", potencia: 83, cilindrada: 1199,
    carrocaria: "Citadino", tipo: "citadino", cor: "Bege",
    portas: 5, lugares: 5, localidade: "Santarém", distrito: "Santarém",
    estado: "Usado", origem: "Nacional", garantia: "18 meses",
    matricula: "CD-10-EF", data: "2026-11-10", destaque: false,
    equipamento: ["Advanced Comfort", "Câmara traseira", "Ecrã 7 polegadas", "Ar condicionado automático", "Cruise control", "Bluetooth"],
    descricao: "C3 Shine com suspensão de conforto e bancos tipo sofá. Carro citadino muito económico."
  },
  {
    id: "hyundai-i20-1-0-t-gdi-premium",
    marca: "Hyundai", modelo: "i20", versao: "1.0 T-GDi Premium",
    preco: 18400, ano: 2023, mes: 7, km: 15000,
    combustivel: "Gasolina", caixa: "Manual", potencia: 100, cilindrada: 998,
    carrocaria: "Citadino", tipo: "citadino", cor: "Cinzento",
    portas: 5, lugares: 5, localidade: "Braga", distrito: "Braga",
    estado: "Usado", origem: "Nacional", garantia: "36 meses",
    matricula: "GH-20-IJ", data: "2026-11-30", destaque: true,
    equipamento: ["Ecrã duplo 10,25 polegadas", "Apple CarPlay sem fios", "Câmara traseira", "Sensores de estacionamento", "Bancos aquecidos", "Faróis LED"],
    descricao: "i20 Premium praticamente novo, ainda com 3 anos de garantia da marca. Optimo estado geral."
  },
  {
    id: "mercedes-sprinter-314-cdi",
    marca: "Mercedes-Benz", modelo: "Sprinter", versao: "314 CDI L2H2",
    preco: 22900, ano: 2019, mes: 3, km: 210000,
    combustivel: "Diesel", caixa: "Manual", potencia: 143, cilindrada: 2143,
    carrocaria: "Comercial", tipo: "comercial", cor: "Branco",
    portas: 4, lugares: 3, localidade: "Porto", distrito: "Porto",
    estado: "Usado", origem: "Nacional", garantia: "12 meses",
    matricula: "KL-30-MN", data: "2026-11-08", destaque: false,
    equipamento: ["Caixa de carga 11 m3", "Ar condicionado", "Sensores de estacionamento", "Bluetooth", "Cruise control", "Porta lateral deslizante"],
    descricao: "Sprinter de trabalho com manutenção em dia e caixa de carga bem tratada. Pronta para empresa."
  },
  {
    id: "porsche-911-carrera-4s",
    marca: "Porsche", modelo: "911", versao: "Carrera 4S PDK",
    preco: 129500, ano: 2019, mes: 10, km: 48000,
    combustivel: "Gasolina", caixa: "Automática", potencia: 450, cilindrada: 2981,
    carrocaria: "Coupé", tipo: "coupe", cor: "Cinzento",
    portas: 2, lugares: 4, localidade: "Lisboa", distrito: "Lisboa",
    estado: "Usado", origem: "Importado", garantia: "12 meses",
    matricula: "OP-40-QR", data: "2026-11-19", destaque: true,
    equipamento: ["Caixa PDK", "Pacote Sport Chrono", "Escape desportivo", "Bancos desportivos", "Suspensão adaptativa", "Câmara traseira"],
    descricao: "911 Carrera 4S com historico completo e extras de fábrica. Viatura de colecionador, sempre em garagem."
  },
  {
    id: "volkswagen-id-3-pro-performance",
    marca: "Volkswagen", modelo: "ID.3", versao: "Pro Performance",
    preco: 24900, ano: 2021, mes: 12, km: 44000,
    combustivel: "Elétrico", caixa: "Automática", potencia: 204, cilindrada: 0,
    carrocaria: "Citadino", tipo: "citadino", cor: "Azul",
    portas: 5, lugares: 5, localidade: "Lisboa", distrito: "Lisboa",
    estado: "Usado", origem: "Importado", garantia: "24 meses",
    matricula: "ST-50-UV", data: "2026-11-17", destaque: false,
    equipamento: ["Bateria 58 kWh", "Carregamento 120 kW", "Ecrã central 10 polegadas", "Apple CarPlay", "Bomba de calor", "Faróis LED"],
    descricao: "ID.3 com bateria em bom estado e autonomia de cerca de 380 km. Carregamento rápido em viagem."
  },
  {
    id: "peugeot-3008-1-5-bluehdi-gt",
    marca: "Peugeot", modelo: "3008", versao: "1.5 BlueHDi GT",
    preco: 22400, ano: 2020, mes: 2, km: 89000,
    combustivel: "Diesel", caixa: "Automática", potencia: 130, cilindrada: 1499,
    carrocaria: "SUV", tipo: "suv", cor: "Cinzento",
    portas: 5, lugares: 5, localidade: "Coimbra", distrito: "Coimbra",
    estado: "Usado", origem: "Nacional", garantia: "18 meses",
    matricula: "WX-60-YZ", data: "2026-11-11", destaque: false,
    equipamento: ["i-Cockpit", "Navegação 3D", "Câmara traseira", "Sensores frente e trás", "Tejadilho panorâmico", "Bancos em pele"],
    descricao: "3008 GT com interior cuidado e revisões na marca. Conforto de SUV com consumos de diesel."
  }
];
