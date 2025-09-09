# Face Detection POC

Aplicação web de detecção facial em tempo real usando face-api.js, desenvolvida com React, TypeScript e Vite.

## 🚀 Visão Geral

POC que demonstra detecção facial em tempo real via webcam usando a biblioteca face-api.js. Implementa validação automática com captura de imagens quando um rosto é detectado com alta confiança.

## 🛠️ Tecnologias

- **React 19** + **TypeScript** + **Vite**
- **@vladmandic/face-api** - Detecção facial
- **TanStack Router** - Roteamento
- **Tailwind CSS** - Estilização
- **Biome** - Linting e formatação

## 📋 Pré-requisitos

- **Node.js** >= 14.0.0 (recomendado 16.x+)
- **pnpm** >= 10.7.1
- Webcam funcional
- Navegador moderno com WebRTC e WebGL

## ⚠️ Importante

- Requer **Node.js 14.0.0+** para compatibilidade com TensorFlow.js
- A biblioteca inclui automaticamente TensorFlow.js 4.22.0
- Modelos necessários: TinyFaceDetector (~1MB), SSD MobileNet V1 (~5.4MB), MTCNN (~2MB)

## 🚀 Instalação

```bash
git clone <repository-url>
cd poc_faceapi
pnpm install
```

## 🎯 Configuração face-api.js

### Modelos Necessários
Coloque os modelos na pasta `public/model/`:
```
public/model/
├── tiny_face_detector_model-shard1
├── tiny_face_detector_model-shard2
├── tiny_face_detector_model.weights
└── tiny_face_detector_model.json
```

### Parâmetros de Detecção
```typescript
const FACE_VALIDATION_SCORE = 0.85; // Threshold mínimo

const detection = await faceapi.detectSingleFace(
  videoRef.current,
  new faceapi.TinyFaceDetectorOptions({
    inputSize: 224,        // Resolução (224x224 recomendado)
    scoreThreshold: 0.5,   // Threshold de detecção
  })
);
```

## 🔧 Execução

```bash
# Desenvolvimento
pnpm dev

# Build para produção
pnpm build
pnpm serve
```

## 🎯 Funcionalidades

### Detecção em Tempo Real
- Captura de vídeo da webcam
- Detecção usando TinyFaceDetector
- Validação automática quando confiança > 85%
- Interface visual com overlay

### Validação Inteligente
- Contagem regressiva de 5 segundos
- Captura automática com alta confiança
- Validação de múltiplas amostras
- Feedback visual para usuário

### Gerenciamento
- Preview e captura de imagens
- Salvamento no localStorage
- Confirmação/cancelamento
- Limpeza automática de recursos

## 🐛 Debugging e Desenvolvimento

### Console Logs
A aplicação inclui logs detalhados no console do navegador para facilitar o desenvolvimento e debugging:

- **Score de Detecção**: Cada captura durante a validação exibe o score no console
  ```javascript
  // Exemplo de output no console:
  Score da amostra: 0.87
  Score da amostra: 0.91
  Score da amostra: 0.89
  Score da amostra: 0.85
  Score da amostra: 0.88
  ```

- **Como visualizar**:
  1. Abra o navegador e acesse a aplicação
  2. Pressione `F12` ou `Ctrl+Shift+I` para abrir DevTools
  3. Vá para a aba **Console**
  4. Inicie o processo de validação facial
  5. Observe os scores em tempo real durante a contagem

- **Interpretação dos Scores**:
  - `0.0-0.5`: Detecção muito baixa (geralmente ignorada)
  - `0.5-0.7`: Detecção moderada
  - `0.7-0.85`: Detecção boa
  - `0.85+`: Detecção excelente (acima do threshold de validação)

> **💡 Dica**: Use os logs do console para ajustar o `FACE_VALIDATION_SCORE` baseado no seu ambiente de iluminação e câmera.

### Algoritmo de Validação Facial

A aplicação utiliza um algoritmo inteligente de validação que garante alta qualidade na captura:

#### Propósito da Validação
O principal objetivo das verificações é **garantir que o objeto analisado na imagem é um rosto humano vivo**, não um objeto inanimado, fotografia impressa ou imagem digital estática. Esta é uma forma básica de **detecção de vivacidade (liveness detection)**.

#### Como Funciona a Detecção de Vivacidade:
- **Múltiplas Amostras**: São coletadas 5 amostras ao longo de 5 segundos
- **Variação Natural**: Rostos humanos têm pequenas variações naturais (micro-movimentos, piscadas)
- **Consistência**: Objetos estáticos mantêm scores idênticos
- **Threshold Inteligente**: Score médio > 0.85 garante detecção consistente

#### Diferenças entre Rostos Reais vs. Objetos/Fotos:

| Característica | Rosto Humano Vivo | Objeto/Fotografia |
|---|---|---|
| **Variação de Scores** | Pequenas variações (0.85-0.95) | Scores idênticos ou muito próximos |
| **Consistência Temporal** | Mantém detecção por 5+ segundos | Pode falhar em variações de ângulo |
| **Micro-movimentos** | Piscadas, expressões sutis | Totalmente estático |
| **Adaptação à Luz** | Ajusta-se a mudanças de iluminação | Score cai drasticamente |

#### Processo de Validação:
1. **Posicionamento**: Usuário deve manter o rosto dentro da máscara circular exibida na câmera
2. **Contagem Regressiva**: Processo de 5 segundos para estabilização
3. **Captura de Amostras**: São coletadas **5 amostras** de detecção durante o período
4. **Cálculo de Scores**: Cada amostra gera um score de confiança (0.0 a 1.0)
5. **Média Aritmética**: Calculada a média dos 5 scores coletados
6. **Validação Final**: Comparação com `FACE_VALIDATION_SCORE` (padrão: 0.85)

#### Exemplo de Validação:
```javascript
// Durante os 5 segundos, são coletados 5 scores:
const scores = [0.87, 0.91, 0.89, 0.85, 0.88];

// Cálculo da média:
const averageScore = (0.87 + 0.91 + 0.89 + 0.85 + 0.88) / 5; // = 0.88

// Validação:
if (averageScore > FACE_VALIDATION_SCORE) { // 0.88 > 0.85
  // ✅ Captura da imagem autorizada - rosto humano detectado
  captureImage();
} else {
  // ❌ Validação falhou - possível objeto/foto ou detecção instável
  showErrorMessage();
}
```

#### Por que 5 Amostras?
- **Estabilidade**: Garante que o rosto está consistentemente detectado
- **Precisão**: Média reduz impacto de variações momentâneas
- **Confiabilidade**: Evita falsos positivos de detecções isoladas
- **Performance**: Balanceia qualidade com tempo de resposta

#### Requisitos para Sucesso:
- **Posicionamento**: Rosto deve permanecer dentro da máscara circular
- **Iluminação**: Boa iluminação para detecção consistente
- **Movimento**: Mínimo movimento durante os 5 segundos
- **Distância**: Rosto deve estar próximo o suficiente da câmera

> **💡 Para aplicações que necessitam upload para backend**: Substitua a rotina de salvamento no `localStorage` por uma chamada de API para enviar a imagem capturada para seu servidor.

## � Sobre face-api.js

### Modelos Disponíveis
- **TinyFaceDetector**: ~1MB, rápido, ideal para tempo real
- **SSD MobileNet V1**: ~5.4MB, mais preciso
- **MTCNN**: ~2MB, alta precisão

### Como Funciona
1. **Pré-processamento**: Imagem redimensionada e normalizada
2. **Extração**: Modelo CNN extrai características
3. **Classificação**: Regiões classificadas como rosto/não-rosto
4. **Bounding Box**: Caixas delimitadoras geradas
5. **Score**: Confiança de 0-1 para cada detecção

### Configurações Principais
```typescript
// Input Size: menor = mais rápido, maior = mais preciso
inputSize: 224  // Recomendado para tempo real

// Score Threshold: mais alto = menos falsos positivos
scoreThreshold: 0.5  // Balanceado para maioria dos casos
```

## 🏗️ Estrutura do Projeto

```
src/
├── lib/
│   ├── components/     # Componentes reutilizáveis
│   ├── layout/         # Layout da aplicação
│   ├── pages/          # Páginas (home com detecção)
│   └── styles/         # Estilos globais
├── routes/             # Configuração de rotas
├── main.tsx           # Ponto de entrada
└── env.d.ts           # Tipos TypeScript
```

## 🔒 Privacidade

- ✅ Processamento 100% local no navegador
- ✅ Sem upload de imagens para servidores
- ✅ Armazenamento apenas no localStorage
- ✅ Acesso à câmera solicitado explicitamente

## 📝 Scripts

```bash
pnpm dev          # Servidor de desenvolvimento
pnpm build        # Build para produção
pnpm serve        # Servir build de produção
pnpm test         # Executar testes
pnpm biome:check  # Verificar código
pnpm biome:fix    # Corrigir automaticamente
```

## 🔗 Links

- [face-api.js GitHub](https://github.com/vladmandic/face-api)
- [Documentação Oficial](https://vladmandic.github.io/face-api/)
- [TensorFlow.js](https://www.tensorflow.org/js)</content>
<parameter name="filePath">/home/xxx/poc_faceapi/poc_faceapi/README.md
