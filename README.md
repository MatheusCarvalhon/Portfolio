# Portfólio de Matheus de Carvalho Nunes

## Reflexão

Separar `pages`, `components` e `services` ajuda a mudar uma parte do aplicativo sem espalhar a alteração pelo restante do código. As páginas organizam o conteúdo e o fluxo de cada rota. Os componentes reutilizáveis concentram aparência, acessibilidade e comportamento de elementos como botões e cards. Os serviços centralizam chamadas HTTP e a validação dos dados recebidos. Assim, uma mudança na resposta da API pode ser tratada no serviço, enquanto ajustes de interface ficam na página ou no componente correspondente.

## Decisões de implementação

- A entrega parcial tem três páginas: Início, Projetos e Contato. O layout mantém a navegação e o rodapé em todas elas e usa o `Outlet` para exibir a página selecionada. O `HashRouter` permite abrir e recarregar essas rotas em hospedagem estática sem configurar redirecionamentos no servidor.
- Os projetos, suas capturas e as informações pessoais ficam no catálogo local. A página Projetos consulta a API pública do GitHub para exibir o número de repositórios públicos. O serviço valida a resposta, e o hook gerencia carregamento, erro, nova tentativa e cancelamento ao sair da página. O catálogo continua disponível se o GitHub estiver indisponível.
- O `ThemeContext` compartilha o tema entre as rotas, e o `localStorage` preserva a escolha entre visitas. Os componentes `Button` e `Card` usam classes do Tailwind para manter estilos comuns reutilizáveis.
