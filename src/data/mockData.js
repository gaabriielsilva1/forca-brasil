export const mockData = [
  // Vestuário (Tamanhos P, M, G, GG)
  { id: 1, name: "Camiseta High-Performance 100% Cotton", price: 89.90, category: "Vestuário", subCategory: "Camisetas", sizes: ["P", "M", "G", "GG"], image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500&q=80", description: "Conforto e resistência para o dia a dia." },
  { id: 2, name: "Calça Resistente G3", price: 259.90, category: "Vestuário", subCategory: "Calças", sizes: ["38", "40", "42", "44", "46"], image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&q=80", description: "Calça reforçada com joelheiras integradas." },
  { id: 3, name: "Jaqueta Adventure Impermeável", price: 299.90, category: "Vestuário", subCategory: "Jaquetas", sizes: ["P", "M", "G", "GG", "XG"], image: "https://images.unsplash.com/photo-1596541530949-c1e1ecaca779?w=500&q=80", description: "Jaqueta ideal para ambientes frios e úmidos." },
  { id: 4, name: "Luvas de Proteção Hard Shell", price: 119.90, category: "Vestuário", subCategory: "Luvas", sizes: ["P", "M", "G"], image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80", description: "Proteção máxima para as mãos em atividades intensas." },
  
  // Cutelaria
  { id: 5, name: "Faca de Sobrevivência SR-7", price: 189.90, category: "Cutelaria", subCategory: "Facas", isControlled: true, image: "https://images.unsplash.com/photo-1589104082498-34eb1df4d9d1?w=500&q=80", description: "Lâmina afiada e durável, feita em aço carbono. Exige verificação de maioridade." },
  { id: 6, name: "Canivete Multiúso XT", price: 89.90, category: "Cutelaria", subCategory: "Canivetes", isControlled: true, image: "https://images.unsplash.com/photo-1614032126233-0f13d80a3164?w=500&q=80", description: "Canivete compacto e prático para o dia a dia. Exige verificação de maioridade." },
  { id: 7, name: "Machado de Aventuras", price: 229.90, category: "Cutelaria", subCategory: "Machados", isControlled: true, image: "https://images.unsplash.com/photo-1508785022875-9cd7c767425f?w=500&q=80", description: "Robusto machado para sobrevivência e camping. Requer documentação." },
  { id: 8, name: "Afiador Diamantado Portátil", price: 49.90, category: "Cutelaria", subCategory: "Afiadores", image: "https://images.unsplash.com/photo-1588058364549-716d5b07850f?w=500&q=80", description: "Mantenha suas lâminas sempre prontas para uso." },

  // Equipamentos
  { id: 9, name: "Lanterna Potente 2000 Lumens", price: 129.90, category: "Equipamentos", subCategory: "Lanternas", image: "https://images.unsplash.com/photo-1534135544487-eb4dcdfd27d8?w=500&q=80", description: "Alta potência e alcance, ideal para atividades noturnas." },
  { id: 10, name: "Corda Paracord 550 - 30m", price: 59.90, category: "Equipamentos", subCategory: "Cordas", image: "https://images.unsplash.com/photo-1585806110252-87ea2860662d?w=500&q=80", description: "Corda de alta resistência para diversas utilidades." },
  { id: 11, name: "Dispositivos de Segurança Reforçados", price: 149.90, category: "Equipamentos", subCategory: "Algemas", isControlled: true, image: "https://images.unsplash.com/photo-1620120015707-16cc763266e8?w=500&q=80", description: "Segurança e durabilidade superior. Equipamento de uso restrito." },
  { id: 12, name: "Rádio Comunicador Dual Band", price: 499.00, category: "Equipamentos", subCategory: "Rádios", image: "https://plus.unsplash.com/premium_photo-1661339097749-e0708688432a?w=500&q=80", description: "Comunicação clara em qualquer terreno." },

  // Calçados (Tamanhos 38 ao 44)
  { id: 13, name: "Coturno de Aventura em Couro", price: 349.90, category: "Calçados", subCategory: "Botas", sizes: ["38", "39", "40", "41", "42", "43", "44"], image: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=500&q=80", description: "Coturno resistente para caminhadas e trilhas." },
  { id: 14, name: "Meias Térmicas Performance", price: 39.90, category: "Calçados", subCategory: "Meias", sizes: ["34-38", "39-43"], image: "https://images.unsplash.com/photo-1582966144574-e866e4d58872?w=500&q=80", description: "Mantenha seus pés secos e protegidos." },
  { id: 15, name: "Palmilhas de Absorção de Impacto", price: 29.90, category: "Calçados", subCategory: "Palmilhas", sizes: ["P", "M", "G"], image: "https://plus.unsplash.com/premium_photo-1663100778744-93335e390c95?w=500&q=80", description: "Conforto extra para longas jornadas." },

  // Mochilas
  { id: 16, name: "Mochila de Expedição 30L", price: 259.90, category: "Mochilas", subCategory: "Assault", image: "https://images.unsplash.com/photo-1553456558-aaf63dd753ce?w=500&q=80", description: "Mochila resistente com múltiplos compartimentos." },
  { id: 17, name: "Mochila Cargueira 70L", price: 549.90, category: "Mochilas", subCategory: "Cargueiras", image: "https://images.unsplash.com/photo-1501555088652-021faa106b9b?w=500&q=80", description: "Ideal para longas expedições e acampamentos." },
  { id: 18, name: "Refil de Hidratação 3L", price: 79.90, category: "Mochilas", subCategory: "Hidratação", image: "https://images.unsplash.com/photo-1596700021677-789d67faaf27?w=500&q=80", description: "Sistema de hidratação prático e higiênico." },

  // Acessórios
  { id: 19, name: "Boné Adventure Estilizado", price: 59.90, category: "Acessórios", subCategory: "Bonés", sizes: ["Único"], image: "https://images.unsplash.com/photo-1588850561448-419f6b82c8a4?w=500&q=80", description: "Estilo e proteção solar em suas aventuras." },
  { id: 20, name: "Cinto de Alta Resistência", price: 79.90, category: "Acessórios", subCategory: "Cintos", sizes: ["P", "M", "G", "GG"], image: "https://images.unsplash.com/photo-1631548692738-98eaddbb82eb?w=500&q=80", description: "Cinto ajustável de alta durabilidade." },
  { id: 21, name: "Patch Bordado Força Brasil", price: 15.00, category: "Acessórios", subCategory: "Patchs", image: "https://images.unsplash.com/photo-1563821037703-90998f86f343?w=500&q=80", description: "Personalização de alta qualidade." },
  { id: 22, name: "Relógio Adventure Digital", price: 199.90, category: "Acessórios", subCategory: "Relógios", image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=500&q=80", description: "Resistente a choques e água." },

  // Camping
  { id: 23, name: "Barraca 3 Pessoas Impermeável", price: 459.90, category: "Camping", subCategory: "Barracas", image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=500&q=80", description: "Acomodação segura para pernoites fora de casa." },
  { id: 24, name: "Saco de Dormir Clima Frio", price: 189.90, category: "Camping", subCategory: "Sacos de Dormir", image: "https://images.unsplash.com/photo-1510672981848-a1c4f1cb5ccf?w=500&q=80", description: "Isolamento térmico para noites geladas." },
  { id: 25, name: "Fogareiro Compacto Portátil", price: 119.90, category: "Camping", subCategory: "Fogareiros", image: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=500&q=80", description: "Fogareiro prático para preparar refeições." }
];
