import request from './request';
export const taskApi = {
    getAll() {
        return request.get('/task/selectAll');
    // 自动拼接 baseURL
    }, add(taskName) {
        return request.post('/task/addTask', {taskName});
    },update(task){
        return request.put('task/updateTask',task);
    },delete(id){
        return request.delete(`/task/deleteTask/${id}`);
    }

};