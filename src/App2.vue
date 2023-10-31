<!--# SPDX-FileCopyrightText: 2023 - 2025 TU Dortmund Malte Mues / 2023 - 2026 Constructor University Bremen gGmbH David Ernst Styn-->
<!--#-->
<!--# SPDX-License-Identifier: Apache-2.0-->
<!--# Copyright 2023 - 2025 TU Dortmund Malte Mues / 2023 - 2026 Constructor University Bremen gGmbH David Ernst Styn-->
<!--#-->
<!--# Licensed under the Apache License, Version 2.0 (the "License");-->
<!--# you may not use this file except in compliance with the License.-->
<!--# You may obtain a copy of the License at-->
<!--#-->
<!--# http://www.apache.org/licenses/LICENSE-2.0-->
<!--#-->
<!--# Unless required by applicable law or agreed to in writing, software-->
<!--# distributed under the License is distributed on an "AS IS" BASIS,-->
<!--# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.-->
<!--# See the License for the specific language governing permissions and-->
<!--# limitations under the License.-->

<script setup lang="ts">
import BlocklySpaces from "./components/blockly/BlocklySpaces.vue";
</script>

<template>
  <div id="app">
    <div class="header">
      <img src="@/assets/geoarmadillo.jpeg" alt="Icon" class="image left"><h1 class="head" >GeoArmadillo</h1><img src="@/assets/geoarmadillo.jpeg" alt="Icon" class="image">
    </div>
    <div class="space">
      <BlocklySpaces/>
    </div>
  </div>
</template>

<style scoped>

.header{
  width:100%;
  height:70px;
  background: #213547;
  color:#f9f9f9;
  display: table;
  text-align: center;
}
.head{
  width:350px;
}
.space{
  height:100%;
  width:100%;
}
.image{
  width: 60px;
  height: 60px;
  margin-top: 5px;
  float:left;
}
.image.left{
  float:right;
}
</style>