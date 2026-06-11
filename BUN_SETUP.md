# Setup con Bun

Desde la carpeta del proyecto:

```powershell
bun install
bun dev
```

Abrir:

```txt
http://localhost:4321/
```

Para compilar:

```powershell
bun run build
```

Para previsualizar build:

```powershell
bun run preview
```

Si venías usando npm en la misma carpeta, limpiar primero:

```powershell
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
Remove-Item -Force package-lock.json -ErrorAction SilentlyContinue
Remove-Item -Force bun.lock, bun.lockb -ErrorAction SilentlyContinue
bun install
bun dev
```
