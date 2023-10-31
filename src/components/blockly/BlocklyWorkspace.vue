<script setup lang="ts">
/*
# SPDX-FileCopyrightText: 2023 - 2025 TU Dortmund Malte Mues / 2023 - 2026 Constructor University Bremen gGmbH David Ernst Styn
#
# SPDX-License-Identifier: Apache-2.0
# Copyright 2023 - 2025 TU Dortmund Malte Mues / 2023 - 2026 Constructor University Bremen gGmbH David Ernst Styn
#
# Licensed under the Apache License, Version 2.0 (the "License");
# you may not use this file except in compliance with the License.
# You may obtain a copy of the License at
#
# http://www.apache.org/licenses/LICENSE-2.0
    #
# Unless required by applicable law or agreed to in writing, software
# distributed under the License is distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
# See the License for the specific language governing permissions and
# limitations under the License.
*/

import {onActivated, onDeactivated, onMounted, ref, shallowRef, watch, nextTick} from "vue";
import * as Blockly from "blockly";
import "@/blocks/GeoarmadilloMainBlocks.js"
import {generate_python_script} from "../../blocks/GeoArmadilloCodeGeneratorPython.ts";
import 'primeicons/primeicons.css'
import {shadowBlockConversionChangeListener} from "@blockly/shadow-block-converter";


const props = defineProps({
  "options": Object,
  "title": String,
  "defaultSpace":{},
  "isActive":Boolean
});
const blocklyToolbox = ref();
const blocklyDiv = ref();
const workspace = shallowRef();
const bodyDiv = ref();
const code = ref("");
const isShowingCode = ref(false)

defineExpose({workspace});

onMounted(() => {
  console.log("mounted")
  const options = props.options || {};
  if (!options["toolbox"]) {
    options["toolbox"] = blocklyToolbox.value;
  }
  workspace.value = Blockly.inject(blocklyDiv.value, options);
  workspace.value.addChangeListener(shadowBlockConversionChangeListener)
});

watch(()=> props.defaultSpace, (space:{
  [key: string]: any;
}) =>{
  if(typeof space === "undefined"){
    console.log("workspace clear");
    workspace.value.clear();
  }else{
    Blockly.serialization.workspaces.load(space, workspace.value);
  }
})

const download = (content: string, file_name:string) => {
  let hiddenElement = document.createElement('a');
  hiddenElement.href = 'data:application/octet-stream,' + encodeURIComponent(content);
  hiddenElement.target = '_blank';
  hiddenElement.download = file_name;
  document.body.appendChild(hiddenElement)
  hiddenElement.click();
  document.body.removeChild(hiddenElement)
}

const currentState = ref()
const saveWorkspace = () => {
  const ser = Blockly.serialization.workspaces.save(workspace.value);
  console.log(ser)
  download(JSON.stringify(ser), props.title + "_workspace.json")
}

const uploadPath = ref()
const reader = new FileReader()
reader.onloadend = (event) =>{
  console.log("loadend event", event)
  const res:string = reader.result as string
  currentState.value = JSON.parse(res)
  Blockly.serialization.workspaces.load(currentState.value, workspace.value);
}
const loadWorkspace = () =>{
  console.log("Going to read", uploadPath.value.files[0])
  reader.readAsText(uploadPath.value.files[0])
}


const downloadPipeline = () =>{
  const code = generate_python_script(workspace.value)
  download(code, props.title + "_pipeline.py")
}

const showPipeline= () =>{
  if(!isShowingCode.value){
    workspace.value.addChangeListener(updateCode)
    blocklyDiv.value.style.width='60%';
    code.value = generate_python_script(workspace.value)
    isShowingCode.value=true
    nextTick(() => {Blockly.svgResize(workspace.value)})
  }else{
    isShowingCode.value=false
    workspace.value.removeChangeListener(updateCode)
    blocklyDiv.value.style.width='100%';
    nextTick(() => {Blockly.svgResize(workspace.value)})
  }
}

const supportedEvents = new Set([
  Blockly.Events.BLOCK_CHANGE,
  Blockly.Events.BLOCK_CREATE,
  Blockly.Events.BLOCK_DELETE,
  Blockly.Events.BLOCK_MOVE,
]);

const updateCode = (event: any) =>{
  if (workspace.value.isDragging()) return;
  if(!supportedEvents.has(event.type) || !isShowingCode) return;
  code.value = generate_python_script(workspace.value)
}

onActivated(() =>{
  if(currentState.value){
    console.log("Load currentstate");
    Blockly.serialization.workspaces.load(currentState.value, workspace.value);
  }
  console.log("Adding change listener")
  workspace.value.addChangeListener(updateCode)
})

onDeactivated(() =>{
  console.log("Save current state");
  currentState.value = Blockly.serialization.workspaces.save(workspace.value);
})
</script>


<template>
  <div class="blocklyComponent">
    <div class="blocklyControl" ref="blocklyControlDiv">
      <label for="workspaceup" class="my-file-upload"><i class="pi pi-file-import"/>Upload Workspace</label>
      <input id="workspaceup" v-on:change="loadWorkspace()" type="file" ref="uploadPath" style="display: none"/>
      <button v-on:click="saveWorkspace()" class="control-button"><i class="pi pi-file-export"/> Download Workspace</button>
      <button v-on:click="downloadPipeline()" class="control-button python"><i class="pi pi-file-export"/> Download Python</button>
      <button v-on:click="showPipeline()" class="control-button python">
        <div v-if="isShowingCode">
          <i class="pi pi-eye-slash"/> Hide Python
        </div>
        <div v-else><i class="pi pi-eye"/> Show Python</div>
      </button>
    </div>
    <div class="bodyDiv" ref = "bodyDiv">
      <div class="isShowingCode?  blocklyDiv60: blocklyDiv100" ref="blocklyDiv" >
        <xml ref="blocklyToolbox" style="display: none">
          <slot></slot>
        </xml>
      </div>
      <div id="pythonCode" v-if="isShowingCode" class="pythonCode">
        {{code}}
      </div>
    </div>
  </div>
</template>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
.bodyDiv {
  height:95%;
  width:100%;
  display: flex;
}
.blocklyDiv100 {
  height: 100%;
  width: 100%;
  text-align: left;
}
.blocklyDiv60 {
  height: 100%;
  width: 100%;
  text-align: left;
}

.blocklyControl {
  height:5%;
  width: 100%;
  text-align: left;
}
.blocklyComponent{
  width: 100%;
  height: 100%;
}

.my-file-upload{
  padding: 0.55em 1.2em;
  border-radius: 8px;
  border: 2px solid transparent;
  background-color: #888888;
  font-size: 1em;
  font-weight:500;
  font-family: initial;
  color:#f9f9f9;
  line-height: normal;
  margin-top: 0.2em;
  margin-left: 0.2em;
  box-sizing: border-box;
  text-align: center;
}
.control-button{
  color:#f9f9f9;
  padding: 0.55em 1.2em;
  border: 2px solid transparent;
  border-radius: 8px;
  background-color: #888888;
  margin-top: 0.2em;
  margin-left: 0.2em;
  font-family: initial;
}
.control-button.python{
  float:left;
}

.pythonCode{
  width:40%;
  height:100%;
  background:#D6DBDF;
  text-align:left;
  overflow-y:scroll;
  white-space: pre;
}
</style>
