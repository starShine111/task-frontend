<template>
  <el-dialog v-model="dialogFormVisible" title="任务表单" width="500"
  @close="handleClose">
    <el-form v-if="form" :model="form">
      <el-form-item label="任务名称" :label-width="formLabelWidth">
        <el-input v-model="form.taskName" autocomplete="off" />
      </el-form-item>
      <el-form-item v-if="form.status" label="任务状态" :label-width="formLabelWidth">
        <el-input v-model="form.status" autocomplete="off" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">
          确定
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup>
import {computed, reactive, ref, watch} from 'vue'
const props=defineProps({
  visible:Boolean,
  title:String,
  formData: {
    type:Object,
    default:()=>({taskName:'',status:'进行中'})
  }
})
const emit=defineEmits(['update:visible','save'])
const dialogFormVisible=computed({
  get:()=>props.visible,
  set:(val)=>emit('update:visible',val)
})
const form=ref({
  ...props.formData
})
watch(
    ()=>props.formData,
    (visible)=>{
      if(visible){
        form.value=props.formData ? {...props.formData}:{taskName:''}
        console.log('after assignment, form.value:', form.value)
      }
    },
    {immediate:true}
)
const handleSubmit=()=>{
  emit('submit',{...form.value})
  dialogFormVisible.value=false
}
const handleClose = () => {
  // 可重置表单，由父组件处理重置逻辑
  // form.value={...props.formData}
}
</script>

<style scoped>

</style>