class CreateLines < ActiveRecord::Migration[8.1]
  def change
    create_table :lines do |t|
      t.string :product, null: false
      t.integer :price_cents, null: false
      t.integer :quantity, null: false
      t.timestamps
    end

  end
end
