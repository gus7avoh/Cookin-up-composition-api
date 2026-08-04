<script lang="ts" setup>

const link_perfil = "https://www.linkedin.com/in/gustavoham/"
const nome_perfil = "Gustavo Henrique Alves Maciel"

</script>

<template>
    <footer class="rodape">
        <span>Desenvolvido por <a :href="link_perfil" target="_blank"> {{ nome_perfil }}</a></span>
    </footer>
</template>


<style scoped>
.rodape {
  background: var(--verde-escuro, #263A29);
  padding: 1.5rem 7.5rem;
  display: flex;
  justify-content: center;
  align-items: center;
}

@media only screen and (max-width: 1300px) {
  .rodape {
    padding: 1.5rem 3.75rem;
  }
}

@media only screen and (max-width: 767px) {
  .rodape {
    padding: 1.5rem;
  }
}
</style>

