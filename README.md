# Vint Web

Versión web de [Vint](https://github.com/david-simba/vint-beats): búsqueda, artistas, álbumes, letras sincronizadas, biblioteca local e importación de playlists. Sin cuentas.

```bash
pnpm install
pnpm dev
```

La API es la de `vint-backend`. Para usar otra: `NEXT_PUBLIC_API_URL=http://localhost:3000 pnpm dev`.

El audio sale del reproductor oficial de YouTube (IFrame), que debe estar visible. Por eso no hay modo sin conexión y en el celular la música se puede cortar con la pantalla apagada. Si YouTube no deja reproducir una canción, el audio lo sirve `/stream` del backend.
