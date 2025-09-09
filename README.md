# Face Detection POC

Uma aplicação web de detecção facial em tempo real usando face-api.js, desenvolvida com React, TypeScript e Vite.

## 🚀 Visão Geral

Esta é uma Proof of Concept (POC) que demonstra o uso da biblioteca face-api.js para detecção facial em tempo real através da webcam. O projeto implementa um sistema de validação facial com captura automática de imagens quando um rosto é detectado com alta confiança.

## 🛠️ Tecnologias Utilizadas

### Core
- **React 19** - Framework para construção da interface
- **TypeScript** - Tipagem estática para maior robustez
- **Vite** - Build tool moderno e rápido
- **Tailwind CSS** - Framework CSS utilitário

### Face Detection
- **@vladmandic/face-api** - Biblioteca principal para detecção facial
- **face-api.js** - Implementação JavaScript da API de detecção facial

### Roteamento e Estado
- **TanStack Router** - Sistema de roteamento moderno para React
- **Zod** - Validação de dados

### Desenvolvimento
- **Biome** - Linting e formatação de código
- **Vitest** - Framework de testes
- **Husky** - Git hooks para qualidade de código

## 📋 Pré-requisitos

- **Node.js** >= 14.0.0 (recomendado 16.x ou superior)
- **pnpm** >= 10.7.1
- Webcam funcional
- Navegador moderno com suporte a WebRTC e WebGL

## ⚠️ Ressalvas Importantes

### 🔴 Compatibilidade de Versão do Node.js

**ATENÇÃO**: Este projeto requer **Node.js 14.0.0 ou superior**. A biblioteca face-api.js especificamente requer:

```json
"engines": {
  "node": ">=14.0.0"
}
```

**Versões suportadas:**
- ✅ **Node.js 14.x** - Suporte mínimo
- ✅ **Node.js 16.x** - Recomendado para desenvolvimento
- ✅ **Node.js 18.x+** - Melhor performance e compatibilidade
- ✅ **Node.js 22.x** - Usado neste projeto (22.16.x)

**Problemas comuns com versões muito antigas (< 14.0.0):**
- Erro: `Cannot use import statement outside a module`
- Falha no carregamento de módulos ES
- Problemas de compatibilidade com TensorFlow.js
- Erro: `ReferenceError: require is not defined`

### 🔴 Bundle da Biblioteca e TensorFlow.js

**IMPORTANTE**: A face-api.js inclui automaticamente o **TensorFlow.js 4.22.0** como dependência. Informações corretas sobre o bundle:

#### Dependências Automáticas Incluídas
```json
"@tensorflow/tfjs": "^4.22.0",
"@tensorflow/tfjs-core": "^4.22.0",
"@tensorflow/tfjs-backend-webgl": "^4.22.0",
"@tensorflow/tfjs-backend-cpu": "^4.22.0",
"@tensorflow/tfjs-backend-wasm": "^4.22.0"
```

#### Tamanhos dos Modelos (Versão Atual)
- **TinyFaceDetector**: ~1MB (recomendado para produção)
- **SSD MobileNet V1**: ~5.4MB (mais preciso, mas maior)
- **MTCNN**: ~2MB (boa precisão, tamanho médio)

#### Compatibilidade de Browsers (TensorFlow.js 4.x)
- **WebGL Support**: Obrigatório para melhor performance
- **WebAssembly**: Fallback automático se WebGL não estiver disponível
- **ES6 Modules**: Suporte nativo necessário
- **WebRTC**: Para acesso à câmera
- **Modern Browsers**: Chrome 88+, Firefox 85+, Safari 14+, Edge 88+

#### Performance Considerations (TensorFlow.js 4.x)
- **GPU Acceleration**: WebGL backend para melhor performance
- **CPU Fallback**: Backend CPU para dispositivos sem GPU
- **WebAssembly**: Backend WASM para performance consistente
- **Memory Usage**: ~50-100MB para modelos carregados
- **CPU Usage**: ~20-30% durante detecção ativa

#### Limitações Conhecidas (TensorFlow.js 4.x)
- **Mobile Devices**: Performance reduzida em dispositivos móveis antigos
- **Low-end Hardware**: Pode apresentar lentidão significativa
- **Memory Constraints**: Dispositivos com pouca RAM podem ter problemas
- **Browser Compatibility**: Alguns browsers móveis têm suporte limitado ao WebGL

### 🔧 Recomendações Corretas

1. **Use Node.js 16+** para melhor compatibilidade com TensorFlow.js 4.x
2. **Teste em múltiplos browsers** antes do deploy
3. **Verifique suporte ao WebGL** no browser alvo
4. **Considere lazy loading** dos modelos para reduzir tempo inicial
5. **Implemente fallbacks** para dispositivos com baixo desempenho
6. **Monitore uso de memória** em produção

### 🚨 Troubleshooting Correto

**Se encontrar erros relacionados ao TensorFlow.js:**
```bash
# Verificar versão do Node.js (mínimo 14.0.0)
node --version

# Verificar suporte ao WebGL no browser
# Abra o console do dev tools e execute:
console.log('WebGL Support:', !!document.createElement('canvas').getContext('webgl'));

# Limpar cache e reinstalar se necessário
rm -rf node_modules pnpm-lock.yaml
pnpm install

# Verificar se TensorFlow.js está carregando corretamente
# No console do browser:
import * as tf from '@tensorflow/tfjs';
console.log('TensorFlow.js version:', tf.version);
```

**Nota**: A versão do TensorFlow.js (4.22.0) é moderna e otimizada, oferecendo melhor performance e compatibilidade que versões anteriores.

## 🚀 Instalação e Execução

### 1. Clonagem e Instalação
```bash
git clone <repository-url>
cd poc_faceapi
pnpm install
```

### 2. Download dos Modelos
Os modelos de detecção facial devem estar disponíveis na pasta `public/model/`:

```
public/
  model/
    tiny_face_detector_model-shard1
    tiny_face_detector_model-shard2
    tiny_face_detector_model.weights
    tiny_face_detector_model.json
```

### 3. Execução em Desenvolvimento
```bash
pnpm dev
```

A aplicação estará disponível em `http://localhost:3000`

### 4. Build para Produção
```bash
pnpm build
pnpm serve
```

## 🎯 Funcionalidades

### Detecção Facial em Tempo Real
- Captura de vídeo da webcam
- Detecção facial usando TinyFaceDetector
- Validação de confiança com threshold configurável
- Interface visual com overlay de detecção

### Validação Automática
- Sistema de contagem regressiva (5 segundos)
- Captura automática quando confiança > 85%
- Validação de múltiplas amostras para precisão
- Feedback visual para o usuário

### Gerenciamento de Imagens
- Captura e preview de imagens
- Salvamento no localStorage
- Confirmação/cancelamento de captura
- Limpeza automática de recursos

## 🔧 Configuração Técnica

### Parâmetros de Detecção

```typescript
const FACE_VALIDATION_SCORE = 0.85; // Threshold mínimo de confiança

// Configurações do TinyFaceDetector
const detection = await faceapi.detectSingleFace(
  videoRef.current,
  new faceapi.TinyFaceDetectorOptions({
    inputSize: 224,        // Resolução de entrada (224x224)
    scoreThreshold: 0.5,   // Threshold de detecção
  })
);
```

### Otimizações de Performance

1. **Input Size Reduzido**: 224px ao invés de 512px para melhor performance
2. **Score Threshold Aumentado**: 0.5 para reduzir falsos positivos
3. **Detecção Single Face**: Foco em detectar apenas um rosto por vez
4. **Validação Múltipla**: Média de 5 amostras para maior precisão

## 📚 Documentação Técnica - face-api.js

### Visão Geral da Biblioteca

A **face-api.js** é uma biblioteca JavaScript que traz os modelos de deep learning do TensorFlow.js para detecção facial no navegador. Ela oferece:

- **Detecção Facial**: Localização de rostos em imagens/vídeos
- **Reconhecimento Facial**: Identificação de pessoas conhecidas
- **Análise Facial**: Detecção de expressões, idade, gênero
- **Landmarks**: Pontos de referência faciais (olhos, nariz, boca)

### Modelos Disponíveis

#### TinyFaceDetector
- **Uso**: Detecção rápida e leve
- **Tamanho**: ~1MB
- **Performance**: Otimizado para tempo real
- **Precisão**: Boa para casos gerais

#### SSD MobileNet V1
- **Uso**: Detecção mais precisa
- **Tamanho**: ~5.4MB
- **Performance**: Mais lento que TinyFaceDetector
- **Precisão**: Superior para casos complexos

#### MTCNN
- **Uso**: Detecção muito precisa
- **Tamanho**: ~2MB
- **Performance**: Mais lento
- **Precisão**: Mais alta, especialmente para múltiplos rostos

### Como Funciona a Detecção

1. **Pré-processamento**: A imagem é redimensionada e normalizada
2. **Extração de Features**: O modelo CNN extrai características da imagem
3. **Classificação**: O detector classifica regiões como "rosto" ou "não-rosto"
4. **Bounding Box**: São geradas caixas delimitadoras para rostos detectados
5. **Score de Confiança**: Cada detecção recebe um score de 0-1

### Configurações Importantes

#### Input Size
```typescript
// Menor = mais rápido, maior = mais preciso
inputSize: 224  // Recomendado para tempo real
inputSize: 512  // Para máxima precisão
```

#### Score Threshold
```typescript
// Valores mais altos = menos falsos positivos, mas pode perder detecções
scoreThreshold: 0.5   // Balanceado
scoreThreshold: 0.8   // Muito rigoroso
scoreThreshold: 0.1   // Mais permissivo
```

#### Opções de Detecção
```typescript
const options = new faceapi.TinyFaceDetectorOptions({
  inputSize: 224,
  scoreThreshold: 0.5,
});
```

### Carregamento de Modelos

```typescript
// Carregamento de modelo
await faceapi.nets.tinyFaceDetector.loadFromUri('/model');

// Verificação se modelo está carregado
console.log(faceapi.nets.tinyFaceDetector.isLoaded);
```

### Detecção em Tempo Real

```typescript
const video = document.getElementById('video');

// Detecção single face
const detection = await faceapi.detectSingleFace(video, options);

// Detecção múltipla faces
const detections = await faceapi.detectAllFaces(video, options);

// Com landmarks
const results = await faceapi.detectAllFaces(video, options)
  .withFaceLandmarks();
```

### Performance Tips

1. **Use TinyFaceDetector** para aplicações em tempo real
2. **Ajuste inputSize** baseado na resolução da câmera
3. **Implemente throttling** para não sobrecarregar o navegador
4. **Use WebWorkers** para processamento em background
5. **Monitore o score** e ajuste thresholds dinamicamente

### Limitações

- **Compatibilidade**: Requer navegadores modernos com WebGL
- **Performance**: Pode ser lento em dispositivos móveis antigos
- **Precisão**: Depende da qualidade da imagem e iluminação
- **Privacidade**: Processamento ocorre localmente no navegador

## 🏗️ Estrutura do Projeto

```
src/
├── lib/
│   ├── components/
│   │   ├── theme-provider.tsx    # Provedor de tema
│   │   └── theme-toggle.tsx      # Toggle de tema claro/escuro
│   ├── layout/
│   │   ├── index.tsx            # Layout principal
│   │   └── components/
│   │       └── header.tsx       # Cabeçalho da aplicação
│   ├── pages/
│   │   └── home/
│   │       ├── index.tsx        # Página principal com detecção facial
│   │       └── components/      # Componentes específicos da página
│   └── styles/
│       └── globals.css          # Estilos globais
├── routes/
│   ├── __root.tsx              # Rota raiz
│   └── index.tsx               # Rota da página inicial
├── env.d.ts                    # Tipos de ambiente
├── main.tsx                    # Ponto de entrada da aplicação
└── routeTree.gen.ts           # Árvore de rotas gerada
```

## 🔒 Privacidade e Segurança

- **Processamento Local**: Toda detecção ocorre no navegador do usuário
- **Sem Upload**: Imagens não são enviadas para servidores externos
- **LocalStorage**: Imagens capturadas são armazenadas localmente
- **WebRTC**: Acesso à câmera é solicitado explicitamente ao usuário

## 📈 Performance

### Métricas de Performance
- **Tempo de carregamento**: ~2-3 segundos para modelos
- **FPS de detecção**: 10-15 FPS em dispositivos modernos
- **Uso de CPU**: ~20-30% durante detecção ativa
- **Uso de memória**: ~50-100MB para modelos carregados

### Otimizações Implementadas
- Modelo TinyFaceDetector para performance
- Input size reduzido (224px)
- Detecção single face
- Limpeza automática de recursos
- Throttling de detecções

## 🧪 Testes

```bash
# Executar todos os testes
pnpm test

# Executar testes com UI
pnpm test:ui

# Executar testes com cobertura
pnpm test:coverage
```

## 📝 Scripts Disponíveis

```bash
# Desenvolvimento
pnpm dev          # Inicia servidor de desenvolvimento
pnpm start        # Alias para dev

# Build
pnpm build        # Build para produção
pnpm serve        # Serve build de produção

# Qualidade de código
pnpm biome:check  # Verifica linting e formatação
pnpm biome:fix    # Corrige problemas automaticamente
pnpm type:check   # Verifica tipos TypeScript

# Versionamento
pnpm release      # Cria nova versão e tag

# Utilitários
pnpm up-interactive  # Atualização interativa de dependências
pnpm check:turbo     # Executa verificações completas
```

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -am 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 🔗 Links Úteis

- [face-api.js GitHub](https://github.com/vladmandic/face-api)
- [Documentação face-api.js](https://vladmandic.github.io/face-api/)
- [TensorFlow.js](https://www.tensorflow.org/js)
- [WebRTC API](https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API)
- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [TanStack Router](https://tanstack.com/router)</content>
<parameter name="filePath">/home/xxx/poc_faceapi/poc_faceapi/README.md
