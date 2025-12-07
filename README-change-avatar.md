# Como Trocar a Foto do Avatar (Foto Bolha)

Este guia explica passo a passo como substituir a imagem do avatar no projeto.

---

## 📁 Onde Colocar a Imagem

### Projeto Vite/React (este projeto)
Coloque sua imagem na pasta `public/`:
```
public/
├── assets/
│   ├── avatar.jpg          ← sua foto 1x (400×400 px)
│   └── avatar@2x.jpg       ← sua foto 2x para retina (800×800 px)
```

> **Importante:** Arquivos na pasta `public/` são servidos diretamente sem passar pelo bundler.
> Use caminho absoluto começando com `/` no código: `/assets/avatar.jpg`

---

## 📐 Especificações da Imagem

| Propriedade | Recomendação |
|-------------|--------------|
| **Formato** | JPG, PNG ou WebP (WebP é mais leve) |
| **Tamanho** | 400×400 px (1x) ou 800×800 px (2x para retina) |
| **Proporção** | 1:1 (quadrada) |
| **Compressão** | JPG: 80%, WebP: 85% |
| **Tamanho máximo** | 100KB (ideal), 200KB (máximo) |

---

## 🔧 3 Métodos para Trocar a Imagem

### Método A — Troca Simples (Arquivo Local)

1. Coloque sua imagem em `public/assets/minha-foto.jpg`
2. Abra o arquivo `src/components/ProfileCard.tsx`
3. Localize o comentário:
   ```tsx
   {/* ============================================================
       SUBSTITUA AQUI PELO CAMINHO DA SUA IMAGEM
   ```
4. Altere o `src` da tag `<img>`:

```tsx
{/* ANTES */}
<img
  src="https://images.unsplash.com/..."
  alt="Foto de perfil"
  ...
/>

{/* DEPOIS - usando arquivo local */}
<img
  src="/assets/minha-foto.jpg"
  alt="Foto de perfil"
  ...
/>
```

---

### Método B — Com srcset para Retina (Alta Resolução)

Para suportar telas retina (2x), prepare duas versões da imagem:
- `avatar@1x.jpg` → 400×400 px
- `avatar@2x.jpg` → 800×800 px

```tsx
<img
  src="/assets/avatar@1x.jpg"
  srcSet="/assets/avatar@1x.jpg 1x, /assets/avatar@2x.jpg 2x"
  alt="Foto de perfil"
  className="w-20 h-20 xs:w-24 xs:h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 object-cover"
/>
```

---

### Método C — Usando background-image (CSS)

Se preferir usar CSS em vez de `<img>`:

1. No componente, substitua a `<img>` por uma `<div>`:
```tsx
<div 
  className="avatar-bg w-20 h-20 xs:w-24 xs:h-24 sm:w-28 sm:h-28 md:w-32 md:h-32"
  role="img"
  aria-label="Foto de perfil"
/>
```

2. No `src/index.css`, adicione:
```css
/* Avatar usando background-image (Método C)
   SUBSTITUA AQUI pela URL da sua imagem */
.avatar-bg {
  background-image: url('/assets/minha-foto.jpg');
  background-size: cover;
  background-position: center;
  border-radius: 50%;
}

/* Para retina */
@media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi) {
  .avatar-bg {
    background-image: url('/assets/minha-foto@2x.jpg');
  }
}
```

---

## 🖼️ Fallback Automático (Se a Imagem Não Carregar)

O projeto já inclui um fallback. Se a imagem falhar, será mostrada uma cor de fundo.

Para customizar o fallback, edite em `src/index.css`:
```css
/* Cor de fallback se a imagem não carregar */
.avatar-inner img {
  background-color: hsl(var(--muted));
}
```

Ou adicione um evento `onError` no React:
```tsx
<img
  src="/assets/minha-foto.jpg"
  alt="Foto de perfil"
  onError={(e) => {
    e.currentTarget.src = '/assets/fallback-avatar.svg';
  }}
  className="..."
/>
```

---

## 🧪 Testar Localmente

### Opção 1 — Usando o servidor Vite (recomendado)
```bash
npm run dev
# Acesse http://localhost:5173
```

### Opção 2 — Servidor HTTP simples (para build)
```bash
npm run build
npx http-server ./dist -p 8080
# Acesse http://localhost:8080
```

### Opção 3 — Python (se disponível)
```bash
npm run build
cd dist
python -m http.server 3000
# Acesse http://localhost:3000
```

---

## 📱 PWA: Atualizar Cache Após Trocar a Imagem

Se o site estiver instalado como PWA e a nova imagem não aparecer:

### Método 1 — Atualizar versão do cache
Abra `public/sw.js` e incremente a versão:
```javascript
// ANTES
const CACHE_NAME = 'devaqn-v1';

// DEPOIS (incrementar para forçar atualização)
const CACHE_NAME = 'devaqn-v2';
```

### Método 2 — Limpar cache via DevTools
1. Abra DevTools (F12)
2. Vá em **Application** → **Service Workers**
3. Clique em **Unregister**
4. Vá em **Application** → **Storage** 
5. Clique em **Clear site data**
6. Recarregue a página

### Método 3 — Via Console do navegador
```javascript
// Cole no console do navegador para desregistrar todos os service workers
navigator.serviceWorker.getRegistrations().then(registrations => {
  registrations.forEach(reg => reg.unregister());
});

// Depois limpe o cache
caches.keys().then(names => {
  names.forEach(name => caches.delete(name));
});

// Recarregue a página
location.reload(true);
```

---

## 🌐 Caminhos: Relativos vs Absolutos

| Tipo | Exemplo | Quando Usar |
|------|---------|-------------|
| **Absoluto** | `/assets/avatar.jpg` | Deploy em domínio raiz (recomendado) |
| **Relativo** | `./assets/avatar.jpg` | Deploy em subpasta |

### Deploy em subpasta (ex: `site.com/meuapp/`)
Se seu deploy não estiver na raiz, configure o `base` no `vite.config.ts`:
```typescript
export default defineConfig({
  base: '/meuapp/',
  // ...
});
```

---

## 🚀 Deploy

### Netlify / Vercel / Render
1. Coloque a imagem em `public/assets/`
2. Faça commit e push
3. O deploy automático incluirá a imagem

### GitHub Pages
Configure o `base` no `vite.config.ts`:
```typescript
base: '/nome-do-repositorio/',
```

---

## ✅ Checklist Final

- [ ] Imagem está em `public/assets/`
- [ ] Proporção 1:1 (quadrada)
- [ ] Tamanho adequado (400×400 ou 800×800 para retina)
- [ ] `src` atualizado em `ProfileCard.tsx`
- [ ] Testado localmente com `npm run dev`
- [ ] Se PWA: cache atualizado (incrementar versão em `sw.js`)
- [ ] Commit e deploy feito

---

## 🆘 Problemas Comuns

| Problema | Solução |
|----------|---------|
| Imagem não aparece | Verifique se o caminho começa com `/` e se o arquivo está em `public/` |
| Imagem cortada | Use `object-fit: cover` e proporção 1:1 |
| Imagem pixelada em retina | Use srcset com versão @2x |
| Cache antigo (PWA) | Incremente CACHE_NAME em `sw.js` |
| Erro 404 | Verifique se o nome do arquivo está correto (case-sensitive) |
