# `starlight-theme-apple`

An Apple Developer Documentation-inspired theme for [Astro Starlight](https://starlight.astro.build).

It was built for [Rift](https://github.com/acsandmann/rift)’s [documentation site](https://acsandmann.github.io/rift-docs/), which uses it with no custom CSS.

- [`packages/starlight-theme-apple`](./packages/starlight-theme-apple): the Starlight plugin.
- [`docs`](./docs): the documentation and component showcase.

## Develop

```sh
bun install
bun run dev    # documentation site
bun run test   # theme tests
bun run build  # documentation build
```

To test the actual distributable in the sibling Rift docs checkout without changing its dependency manifest:

```sh
cd packages/starlight-theme-apple
theme_stage=$(mktemp -d)
bun pm pack --destination "$theme_stage"
cd ../../../rift-docs
tar -xzf "$theme_stage"/starlight-theme-apple-*.tgz -C "$theme_stage"
mv node_modules/starlight-theme-apple "$theme_stage/previous"
mv "$theme_stage/package" node_modules/starlight-theme-apple
bun run check:docs
bun run build:site --force
```

These commands assume the consumer’s dependencies are already installed (for a fresh checkout, install them from the pre-migration revision first). The forced build refreshes cached Markdown that may still reference an earlier Expressive Code stylesheet. Restart the consumer's dev server after installing a new tarball. This checks the package exports and included files as well as the source.

## License

MIT © acsandmann. See [LICENSE](./LICENSE).
