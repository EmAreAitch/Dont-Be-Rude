# frozen_string_literal: true

class Scenario < ApplicationRecord
  has_many :personas, dependent: :destroy

  validates :title, :description, presence: true
end
