class CreateScenarios < ActiveRecord::Migration[8.1]
  def change
    create_table :scenarios do |t|
      t.string :title
      t.text :description
      t.jsonb :metadata

      t.timestamps
    end
  end
end
