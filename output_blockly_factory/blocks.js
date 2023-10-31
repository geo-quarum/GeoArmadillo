Blockly.Blocks['dataframereader'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("Read Dataframe");
    this.appendValueInput("file_name")
        .setCheck("String")
        .appendField("File name to read from");
    this.appendValueInput("NAME")
        .setCheck(null)
        .appendField("Sheet, if excel file?")
        .appendField(new Blockly.FieldTextInput("sheet1"), "NAME");
    this.setColour(230);
 this.setTooltip("\"Reads a Dataframe from file\"");
 this.setHelpUrl("");
  }
};

Blockly.Blocks['normalize'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("Normalize the Dataframe to:");
    this.appendDummyInput()
        .appendField(new Blockly.FieldDropdown([["ARS_Condie1993","ArcheanCratonicShale from Condie (1993)"], ["Chondrite_MS95","Model of Chondrite from McDonough & Sun (1995)"], ["EUS_Bau2018","EuropeanShale from Bau et al. (2018)"]]), "Normalization Data");
    this.setPreviousStatement(true, "Dataframe");
    this.setNextStatement(true, "Dataframe");
    this.setColour(230);
 this.setTooltip("Normalize Data using Pyrolite");
 this.setHelpUrl("https://pyrolite.readthedocs.io/en/develop/examples/geochem/normalization.html");
  }
};

Blockly.Blocks['denormalize'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("Denornamlize Dataframe from:");
    this.appendDummyInput()
        .appendField(new Blockly.FieldDropdown([["option","OPTIONNAME"], ["option","OPTIONNAME"], ["option","OPTIONNAME"]]), "NAME");
    this.setPreviousStatement(true, "Dataframe");
    this.setNextStatement(true, "Dataframe");
    this.setColour(230);
 this.setTooltip("Denormalize the data");
 this.setHelpUrl("https://pyrolite.readthedocs.io/en/develop/examples/geochem/normalization.html");
  }
};

Blockly.Blocks['add_geo_locations'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("Add Geo Locations");
    this.appendValueInput("lon")
        .setCheck("String")
        .appendField("Longitude Column:")
        .appendField(new Blockly.FieldTextInput("Longitude"), "longitude");
    this.appendValueInput("NAME")
        .setCheck("String")
        .appendField("Latitude Column:")
        .appendField(new Blockly.FieldTextInput("Latitude"), "latitude");
    this.appendValueInput("NAME")
        .setCheck("String")
        .appendField("Column name for labels:")
        .appendField(new Blockly.FieldTextInput("geo_locations_name"), "geo_loc_column");
    this.setPreviousStatement(true, "Dataframe");
    this.setNextStatement(true, "Dataframe");
    this.setColour(230);
 this.setTooltip("Add geo locations from natural earth data and other sources.");
 this.setHelpUrl("");
  }
};

Blockly.Blocks['convert_pmol_ppm'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("Convert Xmol/Kg to mass ppm");
    this.setPreviousStatement(true, "Dataframe");
    this.setNextStatement(true, "Dataframe");
    this.setColour(230);
 this.setTooltip("");
 this.setHelpUrl("");
  }
};

Blockly.Blocks['filter_regions'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("Filter Data to Region");
    this.appendValueInput("NAME")
        .setCheck("Number")
        .appendField("Latitude South")
        .appendField(new Blockly.FieldNumber(-90, -90, 90, 0.001), "lat_min");
    this.appendValueInput("NAME")
        .setCheck("Number")
        .appendField("Latitude North")
        .appendField(new Blockly.FieldNumber(90, -90, 90, 0.001), "lat_max");
    this.appendValueInput("NAME")
        .setCheck("Number")
        .appendField("Longitude West")
        .appendField(new Blockly.FieldNumber(-180, -180, 180, 0.001), "lot_min");
    this.appendValueInput("NAME")
        .setCheck("Number")
        .appendField("Longitude East")
        .appendField(new Blockly.FieldNumber(180, -180, 180, 0.001), "lot_max");
    this.setPreviousStatement(true, "Dataframe");
    this.setNextStatement(true, "Dataframe");
    this.setColour(230);
 this.setTooltip("");
 this.setHelpUrl("");
  }
};

Blockly.Blocks['compute_y_anomaly'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("Compute Y Anomaly");
    this.appendValueInput("y_column_name")
        .setCheck("String")
        .appendField("Y anomaly column name")
        .appendField(new Blockly.FieldTextInput("y_anomaly"), "y_column");
    this.setPreviousStatement(true, "Dataframe");
    this.setNextStatement(true, "Dataframe");
    this.setColour(230);
 this.setTooltip("Computes the Y anomaly as Y /(0.5Ho+0.5Dy)");
 this.setHelpUrl("");
  }
};

Blockly.Blocks['make_ree_plot'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("Compute REE/REY Plot");
    this.appendValueInput("NAME")
        .setCheck("String")
        .appendField("Outfile:");
    this.setPreviousStatement(true, "Dataframe");
    this.setNextStatement(true, "Dataframe");
    this.setColour(230);
 this.setTooltip("Plots REE or REY, if Y is in the data");
 this.setHelpUrl("");
  }
};

Blockly.Blocks['dataframe_writer'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("Write DataFrame as CSV");
    this.appendValueInput("outfile")
        .setCheck("String")
        .appendField(new Blockly.FieldLabelSerializable("Outfile:"), "outfile");
    this.setPreviousStatement(true, "Dataframe");
    this.setNextStatement(true, "Dataframe");
    this.setColour(230);
 this.setTooltip("Writes a Dataframe to a csv file");
 this.setHelpUrl("");
  }
};

Blockly.Blocks['pipeline_fragement'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("Pipeline Fragment");
    this.appendDummyInput();
    this.appendValueInput("pipe_name")
        .setCheck("Number")
        .appendField("Number of this fragment");
    this.appendValueInput("description")
        .setCheck("String")
        .appendField(new Blockly.FieldLabelSerializable("Description of this fragment"), "frag_description");
    this.appendDummyInput()
        .appendField("Computation within this fragement");
    this.appendStatementInput("pipe_body")
        .setCheck(null);
    this.appendValueInput("pipe_output")
        .setCheck(null)
        .appendField("Variable for output of fragment");
    this.setInputsInline(false);
    this.setColour(230);
 this.setTooltip("");
 this.setHelpUrl("");
  }
};

Blockly.Blocks['pipeline'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("Pipeline");
    this.appendDummyInput();
    this.appendDummyInput()
        .appendField("Pipeline steps");
    this.appendStatementInput("pipeline")
        .setCheck(null);
    this.setColour(230);
 this.setTooltip("");
 this.setHelpUrl("");
  }
};

Blockly.Blocks['pipeline_fragement_shadow'] = {
  init: function() {
    this.appendValueInput("pipe_fragement")
        .setCheck("Number")
        .appendField(new Blockly.FieldLabelSerializable("pipeline fragment"), "fragement_number");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(230);
 this.setTooltip("");
 this.setHelpUrl("");
  }
};

Blockly.Blocks['df_merge'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("Merge Dataframe");
    this.appendDummyInput();
    this.appendValueInput("Frame A")
        .setCheck(null)
        .appendField(new Blockly.FieldLabelSerializable("Frame A"), "df_a");
    this.appendValueInput("Frame B")
        .setCheck(null)
        .appendField(new Blockly.FieldLabelSerializable("Frame B"), "df_b");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(30);
 this.setTooltip("");
 this.setHelpUrl("");
  }
};

Blockly.Blocks['sava_dataframe_as_variable'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("Save Dataframe as Variable");
    this.appendValueInput("varibale_name")
        .setCheck(null)
        .appendField(new Blockly.FieldLabelSerializable("Variable name:"), "var");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(230);
 this.setTooltip("Makes the dataframe accessible in a variable");
 this.setHelpUrl("");
  }
};

Blockly.Blocks['get_tetraden_model'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("Fit Tetraden and model");
    this.appendDummyInput()
        .appendField("Should save the model")
        .appendField(new Blockly.FieldDropdown([["yes","write_model"], ["no","discard_model"], ["option","OPTIONNAME"]]), "NAME");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(230);
 this.setTooltip("Fit the lambda and tau parameters describing the tetraden effect in the REE pattern");
 this.setHelpUrl("");
  }
};

Blockly.Blocks['select_columns'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("Select Columns");
    this.appendValueInput("columns")
        .setCheck(null)
        .appendField(new Blockly.FieldLabelSerializable("columns"), "columns");
    this.setColour(230);
 this.setTooltip("");
 this.setHelpUrl("");
  }
};

Blockly.Blocks['plot_basemap'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("Plot Locations of Samples on Map");
    this.appendValueInput("NAME")
        .setCheck(null)
        .appendField(new Blockly.FieldLabelSerializable("Outfile:"), "NAME");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(230);
 this.setTooltip("");
 this.setHelpUrl("");
  }
};

Blockly.Blocks['dendogram'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("Create Dendogram");
    this.appendValueInput("columns")
        .setCheck(null)
        .appendField("Columns:");
    this.appendValueInput("outfile")
        .setCheck(null)
        .appendField("Outfile:");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(230);
 this.setTooltip("");
 this.setHelpUrl("");
  }
};

Blockly.Blocks['cluster_hirachical'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("Cluster Data Hirachically");
    this.appendValueInput("columns")
        .setCheck(null)
        .appendField("Columns:");
    this.appendValueInput("threashold")
        .setCheck(null)
        .appendField("Distance Threshold:");
    this.appendValueInput("label_columns")
        .setCheck(null)
        .appendField("Label Column:");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(230);
 this.setTooltip("Computes cluster labels and adds them to the dataframe under given column name");
 this.setHelpUrl("");
  }
};