<template>
  <div class="common-layout">
    <el-container>
      <el-header class="header">任务管理系统</el-header>
      <el-main>
        <div>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-input v-model="searchKeyword" style="width: 240px" placeholder="搜索任务名称" />
            </el-col>
            <el-col :span="6">
              <el-select v-model="statusSelect" placeholder="选择状态">
                <el-option label="进行中" value="进行中" />
                <el-option label="已完成" value="已完成" />
                <el-option label="未完成" value="未完成" />
                <el-option label="不选择" />
              </el-select>
            </el-col>
            <el-col :span="6">
              <el-button type="primary" @click="openAddDialog ">new</el-button>
            </el-col>
          </el-row>
        </div>
        <div>
          <el-table
              :data="filteredTasks"
              style="width: 100%"
          >
            <el-table-column prop="taskName" label="任务" width="180" />
            <el-table-column prop="status" label="状态" />
            <el-table-column prop="createTime" label="创建时间" />
            <el-table-column fixed="right" label="操作" min-width="120">
              <template #default="{row}">
                <el-button link type="primary" size="small" @click="openEditDialog(row) " >
                  Edit
                </el-button>
                <el-button link type="primary" size="small" @click="deleteTask(row.id)">Delete</el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </el-main>
    </el-container>
    <TaskFormDialog
      v-model:visible="dialogVisible"
      :title="dialogTitle"
      :formData="currentForm"
      @submit="handleFormSubmit" />
  </div>
</template>

<script setup>
import {computed, onMounted, reactive, ref} from 'vue'
import request from "@/utils/request.js";
import axios from "axios";
import TaskFormDialog from '@/components/TaskFormDialog.vue'
import {ElMessage, ElMessageBox} from "element-plus";
const allTasks=ref([])
const searchKeyword = ref('')
const statusSelect=ref('')
const dialogVisible=ref(false);
const dialogTitle=ref('');
const currentForm=ref({});
const load=()=>{
  request.get(`/task/selectAll`).then(res=>{
    console.log(res.data);
    allTasks.value=res.data;
  })
}
const filteredTasks=computed(()=>{
  const keyWord=searchKeyword.value.trim().toLowerCase();
  const statusFilter=statusSelect.value
  return allTasks.value.filter(task=> {
    const matchKeyWord = keyWord ? task.taskName.toLowerCase().includes(keyWord) : true
    const matchStatus = !statusFilter || statusFilter === '' ? true : task.status === statusFilter
    return matchKeyWord && matchStatus
  })
})
const openAddDialog =()=>{
  dialogTitle.value='新增任务'
  currentForm.value={taskName:'',status:'未完成'};
  dialogVisible.value=true;
}
const openEditDialog=(row)=>{
  dialogTitle.value='编辑任务';
  currentForm.value={...row};
  dialogVisible.value=true;
}
const handleFormSubmit=async(formData)=>{
  if(formData.id){
    const res=await request.put(`/task/updateTask/${formData.id}`,{
      taskName:formData.taskName,
      status:formData.status
    })
      load()
  }else {
    const res=await request.post(`/task/addTask`,{
      taskName:formData.taskName,
      status:formData.status
    })
      load();
  }
}
const deleteTask=async(id)=>{
  const confirm=await ElMessageBox.confirm('确定删除该任务','提示',{type:'warning'}).catch(()=>false)
  if(!confirm) return
  const res=await request.delete(`/task/deleteById/${id}`)
  ElMessage.success('删除成功')
  load();
}
onMounted(()=>{
  load();
})
</script>

<style scoped>
.common-layout{
  width: 100vw;
  height: 100vh;
}
.header{
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #3683ce;
}
</style>