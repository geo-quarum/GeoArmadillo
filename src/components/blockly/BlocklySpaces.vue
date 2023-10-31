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
import * as Blockly from "blockly";
import {nextTick, ref} from "vue";
import BlocklyWorkspace from "./BlocklyWorkspace.vue";
import {ArmadilloToolbox} from "../../blocks/toolbox/DataFrameToolbox.ts";

import default_workspace from "../../assets/workspace_default.json";

const BlocklyComponents = ref([{title: "a", edit:false, currentPipe:{}, isActive:true},
  {title: "b", edit:false,currentPipe:default_workspace, isActive:false}]);

const current = ref(0);

const clickCounter = ref(0);
const clickTimeout = ref();
const blockComp=ref();
const activeComponent=ref(BlocklyComponents.value[0]);

const startRenameTab = (i:number) =>{
  console.log("start renaming", i)
  BlocklyComponents.value[i].edit= true;
  nextTick(() => {document.getElementById("tab" + i)?.focus()})
}
const endRenameTab = (i:number) =>{
  console.log("renaming done", i)
  BlocklyComponents.value[i].edit= false;
}
const selectTab = (i:number) =>{
  clickCounter.value++;
  current.value = i;
  const oldPipe = Blockly.serialization.workspaces.save(blockComp.value.workspace);
  BlocklyComponents.value.forEach((comp) =>{
    if (comp.isActive) {
      console.log("set", comp.title, oldPipe)
      comp.currentPipe = oldPipe;
      comp.isActive = false;
    }
  });
  BlocklyComponents.value.forEach((comp, index) => {
    if (index === i) {
      activeComponent.value = comp;
      comp.isActive = true;
    }
  });

  if(clickCounter.value == 1){
    clickTimeout.value = setTimeout(()=> {
      clickCounter.value = 0;
    }, 300)
  }else if(clickCounter.value >= 1){
    clearTimeout(clickTimeout.value)
    clickCounter.value = 0;
    startRenameTab(i)
  }
}

const newTab = () =>{
  BlocklyComponents.value.push({title: "newTab", edit:false,currentPipe: {}, isActive:false});
}

const options = {
  media: "media/",
  grid: {
    spacing: 25,
    length: 3,
    colour: "#ccc",
    snap: true,
  },
  // rtl:true,
  // toolboxPosition:"end",
  toolbox: ArmadilloToolbox
};

</script>

<template>
  <div class="blocklySpaces">
  <div class="tabs">
    <ul class="navbar" >
      <template v-for="(cmp, index) in BlocklyComponents">
      <li v-if="cmp.isActive" @click="selectTab(index)" class="activeTab">
        <div v-if="cmp.edit"><input :id="'tab' + index" autofocus v-model="cmp.title" type="text"
                                        v-on:blur="endRenameTab(index)"
                                        @keyup.enter="endRenameTab(index)"
                                        />
        </div>
        <div v-else>{{cmp.title}}</div>
      </li>
      <li v-else="cmp.isActive" @click="selectTab(index)" class="inactiveTab">
        <div v-if="cmp.edit"><input v-model="cmp.title" type="text"
                                    @blur="endRenameTab(index)"
                                    @keyup.enter="endRenameTab(index)"
        />
        </div>
        <div v-else>{{cmp.title}}</div>
      </li>
      </template>
      <li @click="newTab()">
        +
      </li>
    </ul>
  </div>
  <BlocklyWorkspace ref="blockComp" v-bind="{title:activeComponent.title, defaultSpace: activeComponent.currentPipe, isActive:activeComponent.isActive, options:options}"/>
  </div>
</template>

<style>
.navbar{
  display: table;
  list-style: none;
  margin: 2px 2px 0 2px;
  padding: 0px;
  float:left;
  border-spacing: 1px;
}
.tabs{
  display: flex;
  border-bottom: 2px solid #213547;
}
.inactiveTab {
  display: table-cell;
  min-width: 50px;
  border-top-left-radius: 15px;
  border-top-right-radius: 15px;
  min-height: 30px;
  color:#f9f9f9;
  text-align: center;
  padding: 0px 10px;
  vertical-align: center;
  margin: 0 2px;
  background: #213547;
}
.activeTab {
  display: table-cell;
  min-width: 50px;
  border-top-left-radius: 15px;
  border-top-right-radius: 15px;
  min-height: 30px;
  color:#f9f9f9;
  text-align: center;
  padding: 0px 10px;
  vertical-align: center;
  margin: 0 2px;
  background: #888888;
}
.blocklyArea{
  height: 100%;
}
.blocklySpaces{
  width: 100%;
  height: 100%;
}
</style>