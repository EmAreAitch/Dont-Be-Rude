class CreatePersonas < ActiveRecord::Migration[8.1]
  def change
    create_table :personas do |t|
      t.references :scenario, null: false, foreign_key: true
      t.string :name
      t.jsonb :profile

      t.timestamps
    end
  end
end
