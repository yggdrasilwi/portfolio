<script setup>
const Projects=[
  { id: 1,
    name: "lorem",
    desc: "desc",
    tag: "vue 3"
  },
  { id: 2,
    name: "lorem",
    desc: "desc",
    tag: "vue 3"
  },
  { id: 3,
    name: "lorem",
    desc: "desc",
    tag: "vue 3"
  }
]
</script>
 
<style>
.project-list{
  list-style: none;
  display: flex;
  gap: 1rem; /*find more info on rem */
  max-width: 560px;
 
}
.project-item{
  background-color: burlywood;
  border: 1px solid;
  border-radius: 8px;
}
 
</style>